import type { SeeAlsoLink } from "@/components/SeeAlso";

/** The repository, for a reader who wants to check the code. */
export const REPOSITORY = "https://github.com/magicianmike/my-sous";

/** The pages about how MySous is made, in one list, so each page links the others the same way. */
const PAGES: SeeAlsoLink[] = [
  { label: "Design system", href: "/design-system" },
  { label: "Design tokens", href: "/design-tokens" },
  { label: "Storybook", href: "/storybook", newTab: true },
  { label: "GitHub", href: REPOSITORY, newTab: true },
];

/** Every page about how MySous is made but the one at `here`. */
export const seeAlso = (here?: string) => PAGES.filter(({ href }) => href !== here);
