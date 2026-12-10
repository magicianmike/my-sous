// Checks and renders a logo round, so Claude can look at every concept at the sizes that break logos
// before the author sees any of them.
//
//   node --experimental-strip-types .claude/skills/logo-round/scripts/render.ts docs/logo/rounds/01
//   node --experimental-strip-types .claude/skills/logo-round/scripts/render.ts docs/logo/final
//
// For each concept folder (one holding a symbol.svg), it:
// - checks every SVG: no <text>, <image>, <style> or external reference, and every colour is a
//   MySous token (src/design/tokens.ts) or an Ingredient's colour, or currentColor for ink;
//   symbol-ink.svg uses currentColor only;
// - renders renders/symbol-{16,32,180,1024}.png and renders/wordmark.png, with ink as the light theme's;
// - writes the round's sheet.png: per concept, the ink symbol at 16 and 32 px (blown up so each pixel
//   shows), the symbol at 180 on paper and on the dark page (symbol-dark.svg where there is one), and
//   the wordmark.
// A folder holding app-icon.svg is the finalist kit, and also gets its icon and favicon PNGs.
// Exits non-zero if any check fails.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, relative } from "node:path";
import matter from "gray-matter";
import sharp, { type OverlayOptions } from "sharp";
import { palettes, prints } from "../../../../src/design/tokens.ts";

const target = process.argv[2];
if (!target || !existsSync(target)) {
  console.error("Usage: render.ts <round folder | final folder>");
  process.exit(1);
}
const root = join(import.meta.dirname, "..", "..", "..", "..");

// Every colour a logo may use, named so a failure says where a colour would have to come from.
const allowed = new Map<string, string>();
const allow = (value: string, name: string) => {
  if (value.startsWith("#")) allowed.set(value.toLowerCase(), name);
};
for (const [theme, palette] of Object.entries(palettes))
  for (const [key, value] of Object.entries(palette)) allow(value, `palettes.${theme}.${key}`);
for (const [key, value] of Object.entries(prints)) allow(value, `prints.${key}`);
const ingredients = join(root, "content", "ingredients");
for (const file of readdirSync(ingredients).filter((f) => f.endsWith(".md"))) {
  const colour = matter(readFileSync(join(ingredients, file), "utf8")).data.colour ?? {};
  for (const [key, value] of Object.entries(colour)) allow(String(value), `${basename(file, ".md")}.${key}`);
}

const inkLight = palettes.light.ink;
const inkDark = palettes.dark.ink;
const problems: string[] = [];

function check(file: string) {
  const svg = readFileSync(file, "utf8");
  const where = relative(process.cwd(), file);
  for (const tag of ["text", "image", "style", "foreignObject"])
    if (new RegExp(`<${tag}[\\s>]`).test(svg)) problems.push(`${where}: has <${tag}>; outline text and inline everything.`);
  if (/(href|src)\s*=\s*["'](https?:|\/\/|data:)/.test(svg)) problems.push(`${where}: references an outside file.`);
  if (/\b(rgb|hsl)a?\(/.test(svg)) problems.push(`${where}: uses rgb()/hsl(); use a token's hex.`);
  // A mask's black and white say what shows, not what's painted, so they're any value.
  const colours = svg.replace(/<mask[\s\S]*?<\/mask>/g, "").match(/#[0-9a-fA-F]{3,8}\b/g) ?? [];
  for (const colour of new Set(colours.map((c) => c.toLowerCase())))
    if (!allowed.has(colour)) problems.push(`${where}: ${colour} isn't a MySous token or Ingredient colour.`);
  if (basename(file).endsWith("-ink.svg") && colours.length > 0)
    problems.push(`${where}: an ink version uses currentColor only.`);
  const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1].split(/[\s,]+/).map(Number);
  if (/<svg[^>]*\s(width|height)=/.test(svg)) problems.push(`${where}: the root <svg> sets no width or height; the viewBox sizes it.`);
  if (!viewBox) problems.push(`${where}: has no viewBox.`);
  else if (basename(file).startsWith("symbol") && viewBox[2] !== viewBox[3])
    problems.push(`${where}: a symbol's viewBox is square.`);
  return svg;
}

const inked = (svg: string, ink: string) => svg.replaceAll("currentColor", ink);
async function png(svg: string, width: number, height = width, background = "#00000000") {
  // Drawn at 4x, then scaled down, as a browser antialiases an SVG at its size.
  const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1].split(/[\s,]+/).map(Number) ?? [0, 0, 100, 100];
  const scale = Math.max((width * 4) / viewBox[2], (height * 4) / viewBox[3]);
  const big = await sharp(Buffer.from(svg), { density: Math.min(72 * scale, 4800) })
    .resize(width * 4, height * 4, { fit: "contain", background: "#00000000" })
    .png()
    .toBuffer();
  return sharp(big)
    .resize(width, height, { kernel: "lanczos3" })
    .flatten(background === "#00000000" ? false : { background })
    .png()
    .toBuffer();
}

const concepts = existsSync(join(target, "symbol.svg"))
  ? [target]
  : readdirSync(target, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && existsSync(join(target, entry.name, "symbol.svg")))
      .map((entry) => join(target, entry.name))
      .sort();
if (concepts.length === 0) {
  console.error(`${target} has no concept folders (each holds a symbol.svg).`);
  process.exit(1);
}

type Row = { name: string; tiny: Buffer[]; light: Buffer; dark: Buffer; wordmark?: Buffer };
const rows: Row[] = [];

for (const concept of concepts) {
  for (const required of ["symbol.svg", "symbol-ink.svg", "wordmark.svg"])
    if (!existsSync(join(concept, required))) problems.push(`${relative(process.cwd(), concept)}: missing ${required}.`);
  const svgs = readdirSync(concept).filter((f) => f.endsWith(".svg"));
  const source = Object.fromEntries(svgs.map((f) => [f, check(join(concept, f))]));
  if (!source["symbol.svg"]) continue;

  const out = join(concept, "renders");
  mkdirSync(out, { recursive: true });
  for (const size of [16, 32, 180, 1024])
    writeFileSync(join(out, `symbol-${size}.png`), await png(inked(source["symbol.svg"], inkLight), size));
  const ink = source["symbol-ink.svg"] ?? source["symbol.svg"];
  const wordmark = source["wordmark.svg"] ? await png(inked(source["wordmark.svg"], inkLight), 960, 240) : undefined;
  if (wordmark) writeFileSync(join(out, "wordmark.png"), wordmark);

  if (source["app-icon.svg"]) {
    for (const size of [1024, 512, 192, 180])
      writeFileSync(join(out, `app-icon-${size}.png`), await png(inked(source["app-icon.svg"], inkLight), size));
    const favicon = source["favicon.svg"] ?? ink;
    for (const size of [16, 32]) writeFileSync(join(out, `favicon-${size}.png`), await png(inked(favicon, inkLight), size));
  }

  const blowUp = (buffer: Buffer, factor: number, size: number) =>
    sharp(buffer).flatten({ background: prints.paper }).resize(size * factor, size * factor, { kernel: "nearest" }).png().toBuffer();
  rows.push({
    name: basename(concept),
    tiny: [await blowUp(await png(inked(ink, inkLight), 16), 8, 16), await blowUp(await png(inked(ink, inkLight), 32), 4, 32)],
    light: await png(inked(source["symbol.svg"], inkLight), 180, 180, prints.paper),
    dark: await png(inked(source["symbol-dark.svg"] ?? source["symbol.svg"], inkDark), 180, 180, palettes.dark.bg),
    wordmark: wordmark && (await sharp(wordmark).resize(480, 120).flatten({ background: prints.paper }).png().toBuffer()),
  });
}

// The sheet: one 220 px row per concept, named down the left.
const rowHeight = 220;
const width = 1400;
const label = (text: string) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="40"><text x="0" y="28" font-family="Helvetica"
    font-size="22" font-weight="bold" fill="${palettes.light.ink}">${text.replace(/[<&]/g, "")}</text></svg>`);
const layers: OverlayOptions[] = [];
rows.forEach((row, i) => {
  const top = i * rowHeight + 20;
  layers.push({ input: label(row.name.split("-")[0]), left: 20, top: top + 70 });
  layers.push({ input: row.tiny[0], left: 170, top: top + 26 });
  layers.push({ input: row.tiny[1], left: 320, top: top + 26 });
  layers.push({ input: row.light, left: 470, top });
  layers.push({ input: row.dark, left: 670, top });
  if (row.wordmark) layers.push({ input: row.wordmark, left: 870, top: top + 30 });
});
const sheet = await sharp({
  create: { width, height: rows.length * rowHeight + 20, channels: 4, background: palettes.light.bg },
})
  .composite(layers)
  .png()
  .toBuffer();
const sheetFile = join(target, "sheet.png");
writeFileSync(sheetFile, sheet);

console.log(`Rendered ${rows.length} concept(s); sheet at ${sheetFile}`);
if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
