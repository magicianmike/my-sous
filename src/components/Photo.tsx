import { variantName, variantWidths } from "@/images/variants";
import type { Image } from "@/kitchen/kitchen";
import { ImageNote } from "./ContentImage";
import { IngredientMark, type IngredientLook } from "./IngredientMark";
import styles from "./Photo.module.css";

type Props = {
  image?: Image;
  /** The narrowest it shows, in pixels: the smallest made width that's at least this is fetched. */
  width: number;
  /** In place of the photo, until there is one. */
  fallback?: React.ReactNode;
  /** On the first screen: fetched straight away rather than when it scrolls near. */
  priority?: boolean;
  /**
   * Says what the photo is, in its corner: a sparkle for an AI-generated one, as every content image does. Leave
   * out for a thumbnail, and inside a button, where the note's tooltip can't be reached.
   */
  noted?: boolean;
  className?: string;
};

/**
 * A photo that fills its box, for a print, a thumbnail or a banner. Decorative: the name it shows is always
 * beside it, so it has no alt text. A content image that stands alone is a ContentImage. To size it with
 * `className`, qualify the selector by its container (`.chip .photo`), so it outranks this fill whatever order the
 * stylesheets load in.
 */
export function Photo({ image, width, fallback, priority = false, noted = false, className = "" }: Props) {
  if (!image) return <span className={`${styles.photo} ${styles.none} ${className}`}>{fallback}</span>;
  const widths = variantWidths(image.width);
  const made = widths.find((candidate) => candidate >= width) ?? widths.at(-1)!;
  const img = (
    <img
      className={`${styles.photo} ${noted ? "" : className}`}
      src={`/images/${variantName(image.file, made, "webp")}`}
      alt=""
      loading={priority ? undefined : "lazy"}
      decoding="async"
    />
  );
  if (!noted) return img;
  return (
    <span className={`${styles.noted} ${className}`}>
      {img}
      <span className={styles.note}>
        <ImageNote made={image.made} />
      </span>
    </span>
  );
}

/** What an Ingredient looks like to a Photo: its drawing, and its photo once it has one. */
export type IngredientPhotoLook = IngredientLook & { image?: Image };

/** An Ingredient's photo, or its drawing until it has one. */
export function IngredientPhoto({
  ingredient,
  width = 480,
  noted = false,
  className,
}: {
  ingredient: IngredientPhotoLook;
  width?: number;
  /** Says what the photo is, in its corner, as Photo's `noted` does: for a print, not a thumbnail. */
  noted?: boolean;
  className?: string;
}) {
  return (
    <Photo
      image={ingredient.image}
      width={width}
      priority
      noted={noted}
      className={className}
      fallback={<IngredientMark ingredient={ingredient} size="md" />}
    />
  );
}
