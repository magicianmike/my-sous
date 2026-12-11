// Renders the logo's kit (docs/logo/final, journals 0034 and 0036) into the files the site serves: the favicon, the app
// icons the manifest and Apple devices use, and the link preview. Run it again whenever the kit changes; the
// output is committed.
//
//   npm run logo-assets
import { copyFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { prints } from "../src/design/tokens.ts";

const root = join(import.meta.dirname, "..");
const kit = (file: string) => join(root, "docs", "logo", "final", file);
const svg = (file: string) => readFileSync(kit(file), "utf8").replaceAll("currentColor", prints.paperInk);

/** An SVG at `width` × `height`, drawn large and scaled down, as a browser antialiases it. */
async function png(source: string, width: number, height: number, out: string) {
  await sharp(Buffer.from(source), { density: 72 * Math.ceil((width * 4) / 100) })
    .resize(width, height, { fit: "contain", background: prints.paper })
    .flatten({ background: prints.paper })
    .png()
    .toFile(join(root, out));
}

// The favicon: an SVG for browsers that take one, and a PNG for those that don't. It sits on its own paper tile,
// so it holds on a light or a dark tab.
copyFileSync(kit("favicon.svg"), join(root, "public", "icon.svg"));
await png(svg("favicon.svg"), 32, 32, "public/icon-32.png");

// The app icon, full bleed on paper, for Apple's home screen and the manifest. Its tray sits well inside the
// circle a maskable icon keeps (80% across), so the same file serves for "maskable" too.
await png(svg("app-icon.svg"), 180, 180, "public/apple-icon.png");
await png(svg("app-icon.svg"), 192, 192, "public/icon-192.png");
await png(svg("app-icon.svg"), 512, 512, "public/icon-512.png");

// The link preview: the logo, three in, centred on paper. The Case Study keeps its own.
const lockup = svg("lockup-horizontal.svg");
const [, , w, h] = lockup.match(/viewBox="([^"]+)"/)![1].split(" ").map(Number);
const width = 760;
const mark = await sharp(Buffer.from(lockup), { density: 72 * Math.ceil((width * 4) / w) })
  .resize(width, Math.round((width * h) / w))
  .png()
  .toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: prints.paper } })
  .composite([{ input: mark, gravity: "center" }])
  .flatten({ background: prints.paper })
  .png()
  .toFile(join(root, "src", "app", "opengraph-image.png"));

console.log("Rendered the favicon, app icons and link preview from docs/logo/final.");
