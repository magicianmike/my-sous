import sharp, { type OutputInfo } from "sharp";

/**
 * How an image is kept in `content/images/`: a WebP, at most 2400 pixels on its longest side (half as wide again
 * as the widest served file), at a quality that can't be told from the original at full size. The build makes
 * the files the Cook downloads from it. A PNG would be several times the size, and git keeps every version.
 */
export const MASTER = { extension: ".webp", quality: 88, maxSide: 2400 } as const;

/** Writes `input` (a PNG, JPEG, WebP or SVG, as a file path or its bytes) to `out` as a master. */
export async function writeMaster(input: string | Buffer, out: string): Promise<OutputInfo> {
  return sharp(input)
    .rotate()
    .resize({ width: MASTER.maxSide, height: MASTER.maxSide, fit: "inside", withoutEnlargement: true })
    .webp({ quality: MASTER.quality, smartSubsample: true, effort: 6 })
    .toFile(out);
}
