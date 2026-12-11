// Sets text in a font file and prints it as one SVG <path>, so a logo carries no font: every letter is
// outlined, and a glyph can be edited by hand afterwards. OFL fonts only (see the skill's brief).
//
//   node --experimental-strip-types .claude/skills/logo-round/scripts/outline.ts \
//     <font.ttf|otf|woff> "<text>" [--size 100] [--tracking 0] [--axes wght=700,opsz=144,SOFT=100] [--features liga,ss01]
//
// Prints `<path d="…"/>` with the text's baseline at y = size, starting at x = 0, then a comment
// giving its bounding box, so it can be placed and its viewBox set.
import { readFileSync } from "node:fs";
import opentype from "opentype.js";

const args = process.argv.slice(2);
const [fontFile, text] = args;
if (!fontFile || text === undefined) {
  console.error('Usage: outline.ts <font file> "<text>" [--size 100] [--tracking 0] [--axes wght=700] [--features liga]');
  process.exit(1);
}
const option = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};
const size = Number(option("size") ?? 100);
// In thousandths of an em, as type designers count it.
const tracking = Number(option("tracking") ?? 0);
const pairs = (value?: string) =>
  value ? value.split(",").map((pair) => pair.split("=") as [string, string]) : [];

const bytes = readFileSync(fontFile);
const font = opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
const axes = Object.fromEntries(pairs(option("axes")).map(([tag, value]) => [tag, Number(value)]));
if (Object.keys(axes).length > 0) {
  if (!font.variation) {
    console.error(`${fontFile} isn't a variable font; drop --axes or pick a variable file.`);
    process.exit(1);
  }
  font.variation.set(axes);
}
const features = Object.fromEntries((option("features") ?? "").split(",").filter(Boolean).map((tag) => [tag, true]));

/** Glyph by glyph, with kerning but no OpenType features: for fonts whose lookups opentype.js can't run. */
function plainPath() {
  const path = new opentype.Path();
  const glyphs = [...text].map((char) => font.charToGlyph(char));
  let x = 0;
  glyphs.forEach((glyph, i) => {
    // Passing the font applies its variation; the varied glyph carries the varied advance.
    path.extend(glyph.getPath(x, size, size, {}, font));
    const advance = (font.variation ? font.variation.getTransform(glyph) : glyph).advanceWidth ?? 0;
    x += advance * (size / font.unitsPerEm) + tracking * (size / 1000);
    if (glyphs[i + 1]) x += font.getKerningValue(glyph, glyphs[i + 1]) * (size / font.unitsPerEm);
  });
  return path;
}
let path;
try {
  path = font.getPath(text, 0, size, size, { kerning: true, letterSpacing: tracking / 1000, features });
} catch (error) {
  console.error(`Shaping failed (${(error as Error).message}); set glyph by glyph, without OpenType features.`);
  path = plainPath();
}
const box = path.getBoundingBox();
console.log(path.toSVG(2));
console.log(
  `<!-- box: x ${box.x1.toFixed(1)}…${box.x2.toFixed(1)}, y ${box.y1.toFixed(1)}…${box.y2.toFixed(1)}; ` +
    `viewBox="${box.x1.toFixed(1)} ${box.y1.toFixed(1)} ${(box.x2 - box.x1).toFixed(1)} ${(box.y2 - box.y1).toFixed(1)}" -->`,
);
