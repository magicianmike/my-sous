// Builds the review page for a logo round: every concept where the logo will live, at the sizes it
// will live at, so the author judges it in place rather than on a blank canvas.
//
//   node --experimental-strip-types .claude/skills/logo-round/scripts/gallery.ts docs/logo/rounds/01
//
// Writes docs/logo/gallery.html, which Claude publishes as the one gallery Artifact (its URL is in
// docs/logo/README.md). Each concept's SVG goes in as an <img>, with currentColor set to the ink of
// the surface it sits on, so concepts can't clash over ids and 16 px is the browser's own render.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import matter from "gray-matter";
import { palettes, prints } from "../../../../src/design/tokens.ts";

const round = process.argv[2];
if (!round || !existsSync(join(round, "round.md"))) {
  console.error("Usage: gallery.ts <round folder holding round.md>");
  process.exit(1);
}
const root = join(import.meta.dirname, "..", "..", "..", "..");
const { light, dark } = palettes;

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Enough Markdown for a concept's notes: paragraphs, bullet lists, **bold**, *italic* and `code`. */
const markdown = (text: string) =>
  text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const inline = (line: string) =>
        escape(line)
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/\*(.+?)\*/g, "<em>$1</em>")
          .replace(/`(.+?)`/g, "<code>$1</code>");
      if (/^#+\s/.test(block)) return `<h4>${inline(block.replace(/^#+\s*/, ""))}</h4>`;
      if (/^[-*]\s/.test(block))
        return `<ul>${block.split(/\n(?=[-*]\s)/).map((item) => `<li>${inline(item.replace(/^[-*]\s+/, ""))}</li>`).join("")}</ul>`;
      return `<p>${inline(block.replace(/\n/g, " "))}</p>`;
    })
    .join("\n");

const svgImage = (svg: string, ink: string, alt: string, cls: string) =>
  `<img class="${cls}" alt="${escape(alt)}" src="data:image/svg+xml;base64,${Buffer.from(svg.replaceAll("currentColor", ink)).toString("base64")}">`;

const roundDoc = matter(readFileSync(join(round, "round.md"), "utf8"));
const direction = roundDoc.content.match(/## Direction\s*\n([\s\S]*?)(?=\n## |$)/)?.[1] ?? "";
const number = basename(round);

// A folder holding its own symbol.svg, such as the finalist kit, is one concept; a round holds several.
const single = existsSync(join(round, "symbol.svg"));
const concepts = (
  single
    ? ["."]
    : readdirSync(round, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && existsSync(join(round, entry.name, "symbol.svg")))
        .map((entry) => entry.name)
        .sort()
)
  .map((name) => {
    const folder = join(round, name);
    const read = (file: string) => (existsSync(join(folder, file)) ? readFileSync(join(folder, file), "utf8") : undefined);
    const notes = matter(read("concept.md") ?? "");
    const symbol = read("symbol.svg")!;
    // A browser tab shows the favicon where the kit has one, else the one-colour symbol.
    const ink = read("favicon.svg") ?? read("symbol-ink.svg") ?? symbol;
    const wordmark = read("wordmark.svg");
    // The header shows the lockup where there is one, as the app would.
    const header = read("lockup-horizontal.svg") ?? wordmark;
    const headerDark = read("lockup-horizontal-dark.svg") ?? read("wordmark-dark.svg") ?? header;
    const title = String(notes.data.name ?? name);
    const fonts = (notes.data.fonts ?? []) as string[];
    const colours = (notes.data.colours ?? []) as string[];
    // Any other SVG is a state or variant the concept wants seen, such as a living mark's states.
    const standard = ["symbol.svg", "symbol-ink.svg", "symbol-dark.svg", "wordmark.svg", "wordmark-dark.svg"];
    const extras = readdirSync(folder).filter((f) => f.endsWith(".svg") && !standard.includes(f)).sort();
    return `
<article class="concept" id="${escape(single ? number : name)}">
  <header class="concept-head">
    <p class="eyebrow">${escape(single ? "Finalist" : name.split("-")[0])}</p>
    <h2>${escape(title)}</h2>
  </header>
  <div class="stages">
    <figure class="stage on-paper">${svgImage(symbol, prints.paperInk, `${title} symbol on paper`, "mark")}<figcaption>Paper</figcaption></figure>
    <figure class="stage on-linen">${svgImage(symbol, prints.paperInk, `${title} symbol on linen`, "mark")}<figcaption>Linen</figcaption></figure>
    <figure class="stage on-dark">${svgImage(read("symbol-dark.svg") ?? symbol, dark.ink, `${title} symbol on the dark page`, "mark")}<figcaption>Dark page</figcaption></figure>
  </div>
  ${
    extras.length
      ? `<div class="extras">${extras
          .map((f) => {
            // A file named for the dark page sits on it, in its ink.
            const onDark = f.includes("-dark");
            return `<figure class="extra ${onDark ? "on-dark" : "on-paper"}">${svgImage(read(f)!, onDark ? dark.ink : prints.paperInk, `${title}, ${f.replace(".svg", "")}`, "extra-art")}<figcaption>${escape(f.replace(".svg", ""))}</figcaption></figure>`;
          })
          .join("")}</div>`
      : ""
  }
  <div class="contexts">
    <figure class="context">
      <div class="tab on-light-chrome">${svgImage(ink, light.ink, "16 px", "px16")}<span>MySous</span></div>
      <div class="tab on-dark-chrome">${svgImage(ink, dark.ink, "16 px, dark", "px16")}<span>MySous</span></div>
      <figcaption>Browser tab, 16 px · <span class="sizes">${svgImage(ink, light.ink, "32 px", "px32")} 32 px</span></figcaption>
    </figure>
    <figure class="context">
      <div class="homescreen">
        <span class="app-icon">${svgImage(symbol, prints.paperInk, "Home screen icon", "icon")}</span>
        <span class="app-icon dark-icon">${svgImage(read("symbol-dark.svg") ?? symbol, dark.ink, "Home screen icon, dark", "icon")}</span>
      </div>
      <figcaption>Home screen, 60 pt</figcaption>
    </figure>
  </div>
  ${
    wordmark
      ? `<div class="wordmarks">
    <figure class="bar on-light-chrome">${svgImage(header!, light.ink, `${title} wordmark`, "wordmark")}<span class="nav">Ingredients · Cuisines · Dishes</span></figure>
    <figure class="bar on-dark-chrome">${svgImage(headerDark!, dark.ink, `${title} wordmark, dark`, "wordmark")}<span class="nav">Ingredients · Cuisines · Dishes</span></figure>
    <figure class="hero on-paper">${svgImage(wordmark, prints.paperInk, `${title} wordmark, large`, "wordmark-large")}</figure>
  </div>`
      : ""
  }
  <div class="notes">
    ${markdown(notes.content)}
    <dl>
      ${fonts.length ? `<dt>Type</dt><dd>${fonts.map(escape).join("; ")}</dd>` : ""}
      ${colours.length ? `<dt>Colour</dt><dd>${colours.map((c) => `<code>${escape(c)}</code>`).join(" ")}</dd>` : ""}
    </dl>
  </div>
</article>`;
  });

const html = `<title>MySous Logo Rounds</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,600,100;1,9..144,700,100&family=Nunito:wght@400;600;700&display=swap">
<style>
/* A contact sheet on the kitchen table: each concept a print set in every place the logo will live. */
:root {
  --bg: ${light.bg}; --surface: ${light.surface}; --sunk: ${light.sunk}; --line: ${light.line};
  --ink: ${light.ink}; --ink-muted: ${light.inkMuted};
  --font-display: "Fraunces", Georgia, serif; --font-text: "Nunito", system-ui, sans-serif;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {
  --bg: ${dark.bg}; --surface: ${dark.surface}; --sunk: ${dark.sunk}; --line: ${dark.line};
  --ink: ${dark.ink}; --ink-muted: ${dark.inkMuted}; color-scheme: dark } }
:root[data-theme="dark"] {
  --bg: ${dark.bg}; --surface: ${dark.surface}; --sunk: ${dark.sunk}; --line: ${dark.line};
  --ink: ${dark.ink}; --ink-muted: ${dark.inkMuted}; color-scheme: dark }
body { background: var(--bg); color: var(--ink); font: 16px/1.55 var(--font-text);
  padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); padding-block: 32px 64px; }
main { max-width: 1080px; margin: 0 auto; display: grid; gap: 56px; }
.eyebrow { margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ink-muted); }
h1, h2 { font-family: var(--font-display); font-style: italic; font-weight: 700; margin: 0; text-wrap: balance;
  font-variation-settings: "SOFT" 100, "WONK" 0; }
h1 { font-size: clamp(32px, 6vw, 48px); line-height: 1.1; }
h2 { font-size: 28px; line-height: 1.2; }
.intro { display: grid; gap: 12px; max-width: 65ch; }
.intro p { margin: 0; }
.concept { display: grid; gap: 20px; padding-top: 32px; border-top: 1px solid var(--line); }
.concept-head { display: grid; gap: 4px; }
figure { margin: 0; }
figcaption { font-size: 13px; color: var(--ink-muted); }
.stage figcaption { color: inherit; opacity: 0.7; }
/* Stages are fixed surfaces: they show the logo on paper, linen and the dark page whatever the viewer's theme. */
.on-paper { background: ${prints.paper}; color: ${prints.paperInk}; }
.on-linen { color: ${prints.paperInk}; background-color: ${light.bg};
  background-image: repeating-linear-gradient(0deg, ${prints.weave} 0 1px, transparent 1px 3px),
    repeating-linear-gradient(90deg, ${prints.weave} 0 1px, transparent 1px 3px),
    linear-gradient(${prints.linenThread}22, ${prints.linenThread}22); }
.on-dark { background: ${dark.bg}; color: ${dark.ink}; }
.on-light-chrome { background: ${light.surface}; color: ${light.ink}; border: 1px solid ${light.line}; }
.on-dark-chrome { background: ${dark.surface}; color: ${dark.ink}; border: 1px solid ${dark.line}; }
.stages { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.stage { display: grid; justify-items: center; gap: 8px; padding: 24px 12px 12px; border-radius: 4px; }
.mark { width: min(180px, 100%); aspect-ratio: 1; }
.extras { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
.extra { display: grid; justify-items: center; align-content: center; gap: 8px; padding: 16px 12px 10px; border-radius: 4px; }
.extra figcaption { color: inherit; opacity: 0.7; }
.extra-art { height: 96px; width: auto; max-width: 100%; }
.contexts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.context { display: grid; gap: 8px; align-content: start; padding: 16px; background: var(--sunk); border-radius: 4px; }
.tab { display: flex; align-items: center; gap: 8px; width: 220px; max-width: 100%; padding: 8px 12px; border-radius: 8px 8px 0 0; font-size: 13px; }
.px16 { width: 16px; height: 16px; flex: none; }
.px32 { width: 32px; height: 32px; vertical-align: middle; }
.homescreen { display: flex; gap: 16px; }
.app-icon { display: grid; place-items: center; width: 60px; height: 60px; border-radius: 13.5px; overflow: hidden; background: ${prints.paper};
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.2); }
.app-icon.dark-icon { background: ${dark.bg}; }
.icon { width: 60px; height: 60px; }
.wordmarks { display: grid; gap: 12px; }
.bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 14px 20px; border-radius: 4px; }
.wordmark { height: 28px; width: auto; max-width: 60%; }
.nav { font-size: 14px; font-weight: 600; }
.hero { display: grid; place-items: center; padding: 40px 16px; border-radius: 4px; }
.wordmark-large { height: 96px; width: auto; max-width: 100%; }
.notes { max-width: 65ch; }
.notes h4 { margin: 16px 0 4px; font-size: 14px; }
.notes p, .notes ul { margin: 0 0 8px; }
.notes dl { display: grid; grid-template-columns: max-content 1fr; gap: 4px 12px; margin: 12px 0 0; font-size: 14px; }
.notes dt { font-weight: 700; color: var(--ink-muted); }
.notes dd { margin: 0; min-width: 0; }
code { font-size: 0.9em; overflow-wrap: anywhere; }
@media (max-width: 640px) {
  .stages, .contexts { grid-template-columns: minmax(0, 1fr); }
}
</style>
<main>
  <header class="intro">
    <p class="eyebrow">${single ? "Logo" : `Logo round ${escape(number)}`}</p>
    <h1>${escape(String(roundDoc.data.title ?? `Round ${number}`))}</h1>
    ${markdown(direction)}
    <p>${single ? "Reply in the chat: is the kit right, or what should change?" : "Reply in the chat with what to keep, what to drop, and what to push: “keep c2 and c5, push c5 bolder”."}</p>
  </header>
  ${concepts.join("\n")}
</main>
`;

mkdirSync(join(root, "docs", "logo"), { recursive: true });
const out = join(root, "docs", "logo", "gallery.html");
writeFileSync(out, html);
console.log(`Gallery for round ${number}, ${concepts.length} concept(s): ${out}`);
