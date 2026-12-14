// Puts an image into content as a master (see src/images/master.ts), from a PNG, JPEG or WebP of any size,
// replacing one of the same name.
//
//   npm run image:add -- <source file> <image name>
//   npm run image:add -- ~/Downloads/fritters.png fritters
//
// Writes content/images/<image name>.webp; name it in the content as `file: <image name>.webp`.
import { join } from "node:path";
import { MASTER, writeMaster } from "../src/images/master.ts";

const [source, name] = process.argv.slice(2);
if (!source || !name || name.includes(".")) {
  console.error("Usage: npm run image:add -- <source file> <image name, without an extension>");
  process.exit(1);
}

const out = join(import.meta.dirname, "..", "content", "images", `${name}${MASTER.extension}`);
const { width, height, size } = await writeMaster(source, out);
console.log(`Wrote ${out}: ${width}×${height}, ${Math.round(size / 1000)} KB.`);
