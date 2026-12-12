/** The kinds of Pairing Reason, in the order an Ingredient's Pairings are grouped. */
export const PAIRING_REASON_CATEGORIES = ["contrast", "aromatic bridge", "texture", "tradition"] as const;

export type PairingReasonCategory = (typeof PAIRING_REASON_CATEGORIES)[number];

/** How each category is headed for the Cook: an answer to "What goes with lemon?". */
export const PAIRING_REASON_HEADINGS: Record<PairingReasonCategory, string> = {
  contrast: "For contrast",
  "aromatic bridge": "Through shared aromas",
  texture: "For texture",
  tradition: "By tradition",
};

/** The kinds of Ingredient, in the order the Ingredients page lists them. */
export const INGREDIENT_CATEGORIES = [
  "herb",
  "allium",
  "aromatic",
  "spice",
  "citrus",
  "produce",
  "meat",
  "seafood",
  "egg",
  "dairy",
  "grain",
  "nut",
  "condiment",
  "blend",
] as const;

export type IngredientCategory = (typeof INGREDIENT_CATEGORIES)[number];

/** How each kind is headed for the Cook. */
export const INGREDIENT_CATEGORY_HEADINGS: Record<IngredientCategory, string> = {
  herb: "Herbs",
  allium: "Alliums",
  aromatic: "Aromatics",
  spice: "Spices",
  citrus: "Citrus",
  produce: "Produce",
  meat: "Meat",
  seafood: "Fish and seafood",
  egg: "Eggs",
  dairy: "Dairy",
  grain: "Grains and bread",
  nut: "Nuts and seeds",
  condiment: "Condiments",
  blend: "Blends",
};

/** What each kind does in a dish, in a few words, for the eyebrow over its shelf. */
export const INGREDIENT_CATEGORY_ROLES: Record<IngredientCategory, string> = {
  herb: "Fresh and green, to finish",
  allium: "The savoury base",
  aromatic: "Warmth and perfume",
  spice: "Heat and depth",
  citrus: "Brightness and lift",
  produce: "Body and colour",
  meat: "The heart of the plate",
  seafood: "Light and briny",
  egg: "Richness that binds",
  dairy: "Cream and tang",
  grain: "Something to soak it up",
  nut: "Crunch and richness",
  condiment: "Salt, sour and sweet",
  blend: "Many flavours at once",
};
