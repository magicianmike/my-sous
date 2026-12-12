// Makes the image files the site serves, before `next build` and `next dev`. See src/images/build.ts.
import { cp } from "node:fs/promises";
import { join } from "node:path";
import { buildImages } from "../src/images/build.ts";

const root = join(import.meta.dirname, "..");
// The files are made in node_modules/.cache, which Vercel's build cache keeps between deploys (public/ isn't),
// so a deploy makes only the images that changed, then copied to public/, which the site serves. What each image
// was made from is kept beside them.
const cache = join(root, "node_modules", ".cache", "images");
const made = await buildImages(join(root, "content", "images"), join(cache, "files"), join(cache, "made-from.json"));
await cp(join(cache, "files"), join(root, "public", "images"), { recursive: true });
console.log(made.length > 0 ? `Images made: ${made.join(", ")}.` : "Images are up to date.");
