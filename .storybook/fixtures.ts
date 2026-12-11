/// <reference types="vite/client" />
// Ingredients for stories, read from content/ so their names, colours and drawings stay the real ones.
import { parse } from "yaml";
import type { IngredientLook } from "@/components/IngredientMark";
import type { Image } from "@/kitchen/kitchen";
import panSauceMarkdown from "../content/recipes/pan-sauce.md?raw";
import whiteWineVinegarMarkdown from "../content/ingredients/white-wine-vinegar.md?raw";
import basilDrawing from "../content/ingredients/basil.svg?raw";
import basilMarkdown from "../content/ingredients/basil.md?raw";
import chileDrawing from "../content/ingredients/chile.svg?raw";
import chileMarkdown from "../content/ingredients/chile.md?raw";
import cuminDrawing from "../content/ingredients/cumin.svg?raw";
import cuminMarkdown from "../content/ingredients/cumin.md?raw";
import chickenThighDrawing from "../content/ingredients/chicken-thigh.svg?raw";
import chickenThighMarkdown from "../content/ingredients/chicken-thigh.md?raw";
import garlicDrawing from "../content/ingredients/garlic.svg?raw";
import garlicMarkdown from "../content/ingredients/garlic.md?raw";
import tomatoDrawing from "../content/ingredients/tomato.svg?raw";
import tomatoMarkdown from "../content/ingredients/tomato.md?raw";
import lemonDrawing from "../content/ingredients/lemon.svg?raw";
import lemonMarkdown from "../content/ingredients/lemon.md?raw";

function ingredient(id: string, markdown: string, drawing: string): IngredientLook {
  const { name, colour } = parse(markdown.split("---")[1]);
  return { id, name, colour, drawing };
}

/** A content image as the app has it, its size as the build measures it from content/images. */
function image(markdown: string, width: number, height: number): Image {
  const { image } = parse(markdown.split("---")[1]);
  return { file: image.file, alt: image.alt, made: image.provenance.made, width, height };
}

export const lemon = ingredient("lemon", lemonMarkdown, lemonDrawing);
export const garlic = ingredient("garlic", garlicMarkdown, garlicDrawing);
export const chickenThigh = ingredient("chicken-thigh", chickenThighMarkdown, chickenThighDrawing);
export const basil = ingredient("basil", basilMarkdown, basilDrawing);
export const chile = ingredient("chile", chileMarkdown, chileDrawing);
export const tomato = ingredient("tomato", tomatoMarkdown, tomatoDrawing);
export const cumin = ingredient("cumin", cuminMarkdown, cuminDrawing);

/** A placeholder, rendered from the drawings until a reviewed image arrives. The last Ingredient in the image loop, so it stays one longest. */
export const whiteWineVinegarImage = image(whiteWineVinegarMarkdown, 1600, 1067);
/** A reviewed, AI-generated image. */
export const panSauceImage = image(panSauceMarkdown, 1536, 1024);
