import { z } from "zod";
import { INGREDIENT_CATEGORIES, PAIRING_REASON_CATEGORIES } from "./categories";

/** The content format, as checked at build time. */

const hex = z.string().regex(/^#[0-9a-f]{6}$/i, "use a six-digit hex colour, such as #2f5714");

// A web page the reader can open; the page renders it as a link.
const webPage = z.url({ protocol: /^https?$/, error: "cite a web page, with a link starting https:// or http://" });

const citationSchema = z.object({
  title: z.string().min(1),
  url: webPage.optional(),
});

/** A citation that must link to its source. */
const linkedCitationSchema = citationSchema.extend({ url: webPage });

/**
 * A Slot type a Cuisine has fewer than three Ingredients for, because its cooking seldom uses one,
 * with a sourced reason; the content checks hold every launch Cuisine to three otherwise.
 */
const slotExceptionSchema = z.object({
  slotType: z.string().min(1),
  reason: z.string().min(1),
  citations: z.array(linkedCitationSchema).min(1, "cite at least one source for an exception"),
});

export const cuisineSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  /** One of the Cuisines MySous launches with, each covered across every Formula Slot. */
  launch: z.boolean().default(false),
  slotExceptions: z.array(slotExceptionSchema).default([]),
});

/** What safety-sensitive steps need to know about an Ingredient, and where that comes from. */
export const SAFETY_TOPICS = ["handling", "cooking"] as const;

const safetyGuidanceSchema = z.object({
  note: z.string().min(1),
  citations: z.array(citationSchema).min(1, "cite at least one source for safety guidance"),
});

/** A day, as YAML writes it; frontmatter reads an unquoted date as a Date, so either is taken. */
const day = z.union([z.iso.date(), z.date().transform((date) => date.toISOString().slice(0, 10))]);

/** The author's check that an image shows what it's for: the right Ingredient, or the dish as written. */
const reviewSchema = z.strictObject({ date: day, matches: z.boolean() });

/** How an image was made. AI-generated images are made while writing content, never while the app runs. */
const provenanceSchema = z.discriminatedUnion(
  "made",
  [
    z.strictObject({
      made: z.literal("ai-generated"),
      model: z.string({ error: "name the model that made the image" }).min(1, "name the model that made the image"),
      prompt: z.string({ error: "give the prompt the image was made from" }).min(1, "give the prompt the image was made from"),
      date: day,
      review: reviewSchema.optional(),
    }),
    // Rendered from the drawings, to stand in until the real image arrives.
    z.strictObject({ made: z.literal("placeholder"), date: day, review: reviewSchema.optional() }),
  ],
  { error: 'say how the image was made: "ai-generated" (with its model, prompt and date) or "placeholder"' },
);

/** An image file under `images/`, its alt text, and where it came from. */
export const imageSchema = z.object({
  file: z.string().min(1),
  alt: z
    .string({ error: "give the image alt text, written for the Cook" })
    .min(1, "give the image alt text, written for the Cook"),
  provenance: provenanceSchema,
});

/** An Ingredient's own colours: its drawing's stroke sits on its wash, in each theme. */
const ingredientColourSchema = z.object({
  wash: hex,
  washDark: hex,
  stroke: hex,
  strokeDark: hex,
});

export const ingredientSchema = z.object({
  name: z.string().min(1),
  category: z.enum(INGREDIENT_CATEGORIES),
  /** For a Blend: what it typically includes, in plain words. */
  typicallyIncludes: z.array(z.string().min(1)).optional(),
  cuisines: z.array(z.string()).default([]),
  slotTypes: z.array(z.string().min(1)).default([]),
  /**
   * For a preparation MySous has a Formula for, such as béchamel: that Formula's id. Wherever the Ingredient
   * fills a part of another dish, the dish links to it: a nested Formula.
   */
  formula: z.string().min(1).optional(),
  tip: z.string().min(1),
  culturalContext: z.string().min(1).optional(),
  essay: z.string().min(1, "the Ingredient needs an essay below its frontmatter"),
  colour: ingredientColourSchema,
  /** Conservative, cited guidance for an Ingredient that needs it, such as poultry. */
  safety: z.partialRecord(z.enum(SAFETY_TOPICS), safetyGuidanceSchema).optional(),
  /** Single-line drawing on a 48-unit grid: the inside of an <svg viewBox="0 0 48 48">. */
  drawing: z.string(),
  image: imageSchema.optional(),
});

const pairingReasonSchema = z.object({
  category: z.enum(PAIRING_REASON_CATEGORIES),
  note: z.string().min(1),
  detail: z.string().min(1).optional(),
});

export const pairingSchema = z.object({
  ingredients: z.tuple([z.string(), z.string()]),
  reasons: z.array(pairingReasonSchema).default([]),
  cuisines: z.array(z.string()).default([]),
  citations: z.array(citationSchema).default([]),
});

const slotSchema = z
  .object({
    id: z.string().min(1),
    /** What the Slot asks for, in words, such as "an acid". */
    role: z.string().min(1),
    /** The Slot type an Ingredient must list to fill this Slot. */
    accepts: z.string().min(1).optional(),
    /** For a staple, such as a frittata's eggs: the Ingredients that can fill it, by id, instead of a Slot type. */
    ingredients: z.array(z.string().min(1)).min(1).optional(),
    required: z.boolean().default(true),
  })
  .refine(({ accepts, ingredients }) => (accepts === undefined) !== (ingredients === undefined), {
    message: "give a Slot exactly one of the Slot type it accepts or the Ingredients it lists",
  });

export const formulaSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  slots: z.array(slotSchema).min(1),
  /** Steps that refer to Slots as {slotId}. */
  method: z.array(z.string().min(1)).min(1),
  /** A typical result. */
  image: imageSchema.optional(),
});

// Strict, so a stray key fails: an unquoted comma in a YAML `{ … }` line splits a note into one.
const recipeIngredientSchema = z
  .strictObject({
    /** How much, in plain words, such as "2 cloves" or "1 tbsp": for a Slot, whatever fills it. */
    amount: z.string().min(1),
    /** The Slot whose Ingredient this is; or, for something outside the Formula, its name. */
    slot: z.string().min(1).optional(),
    name: z.string().min(1).optional(),
    /** For a Slot, the note for whatever fills it without one of its own. */
    note: z.string().min(1).optional(),
    /**
     * For a Slot: particular Ingredients that can fill it, by id, with their own amount, a note, and
     * the name as it reads after that amount (a plural, such as "limes").
     */
    for: z
      .record(
        z.string(),
        z.strictObject({
          amount: z.string().min(1),
          name: z.string().min(1).optional(),
          note: z.string().min(1).optional(),
        }),
      )
      .optional(),
  })
  .refine(({ slot, name }) => (slot === undefined) !== (name === undefined), {
    message: "give either a slot or a name",
  });

const recipeStepSchema = z.object({
  /** Refers to Slots as {slotId}, like a Formula's method. */
  text: z.string().min(1),
  /** A step whose safety depends on what fills a Slot; it shows that Ingredient's guidance on the topic. */
  safety: z.object({ slot: z.string().min(1), about: z.enum(SAFETY_TOPICS) }).optional(),
  /** A step's own cited guidance, for a staple such as cooked rice that no Slot's Ingredient gives. */
  guidance: safetyGuidanceSchema
    .extend({ citations: z.array(linkedCitationSchema).min(1, "cite at least one source for safety guidance") })
    .optional(),
});

export const recipeSchema = z.object({
  serves: z.number().int().positive(),
  /** In minutes. */
  time: z.object({ prep: z.number().int().nonnegative(), cook: z.number().int().nonnegative() }),
  /** The recipe as written: each Slot's Ingredients (one, or a list), by Slot id, for parts the basket leaves empty. */
  fills: z.record(
    z.string(),
    z.union([z.string(), z.array(z.string()).min(1)]).transform((ids) => (typeof ids === "string" ? [ids] : ids)),
  ),
  ingredients: z.array(recipeIngredientSchema).min(1),
  steps: z.array(recipeStepSchema).min(1),
  /** The finished dish, as written. */
  image: imageSchema.optional(),
});

/** An image as the app uses it: its file, alt text, size in pixels, and how it was made. */
export type Image = {
  file: string;
  alt: string;
  width: number;
  height: number;
  made: z.infer<typeof provenanceSchema>["made"];
};

/** Content as written, with its image (if any) checked and measured. */
type WithImage<T> = Omit<T, "image"> & { image?: Image };

export type Cuisine = z.infer<typeof cuisineSchema>;
export type PairingReason = z.infer<typeof pairingReasonSchema>;
export type Citation = z.infer<typeof citationSchema>;
export type Slot = z.infer<typeof slotSchema>;

/** Whether an Ingredient can go in a Slot: it's on the Slot's list, or it lists the Slot's type. */
export function fitsSlot(slot: Slot, { id, slotTypes }: { id: string; slotTypes: string[] }): boolean {
  return slot.ingredients ? slot.ingredients.includes(id) : slotTypes.includes(slot.accepts!);
}

/** The Slot types the Formulas accept; a Slot that lists its Ingredients adds none. */
export function acceptedSlotTypes(formulas: { slots: Slot[] }[]): Set<string> {
  return new Set(formulas.flatMap(({ slots }) => slots.flatMap(({ accepts }) => accepts ?? [])));
}

export type Formula = WithImage<z.infer<typeof formulaSchema>>;
export type IngredientContent = { id: string } & WithImage<z.infer<typeof ingredientSchema>>;
export type PairingContent = z.infer<typeof pairingSchema>;
export type SafetyGuidance = z.infer<typeof safetyGuidanceSchema>;
/** A Formula's Recipe, named by the Formula it belongs to. */
export type RecipeContent = { formula: string } & WithImage<z.infer<typeof recipeSchema>>;

/** Validated content, plain data: what a Kitchen is built from, on the server or in the browser. */
export type KitchenContent = {
  cuisines: Cuisine[];
  ingredients: IngredientContent[];
  pairings: PairingContent[];
  formulas: Formula[];
  recipes: RecipeContent[];
};
