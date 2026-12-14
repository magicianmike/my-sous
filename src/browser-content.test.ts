import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { expect, it } from "vitest";
import { browserContent, loadKitchen } from "./kitchen";

const src = join(process.cwd(), "src");

/** A local import's file: relative or `@/`, with or without its extension; undefined for a package or a stylesheet. */
function resolve(from: string, specifier: string): string | undefined {
  const base = specifier.startsWith("@/") ? join(src, specifier.slice(2)) : specifier.startsWith(".") ? join(dirname(from), specifier) : undefined;
  if (!base) return undefined;
  return [base, `${base}.tsx`, `${base}.ts`, join(base, "index.tsx"), join(base, "index.ts")].find(
    (path) => /\.tsx?$/.test(path) && existsSync(path),
  );
}

/** Every app and component file that runs in the browser: each "use client" module and what it imports, all the way down. */
function browserFiles(): string[] {
  const all = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      return entry.isDirectory() ? all(path) : /\.tsx?$/.test(entry.name) && !/\.(test|stories)\./.test(entry.name) ? [path] : [];
    });
  const queue = all(src).filter((file) => /^["']use client["'];?$/m.test(readFileSync(file, "utf8")));
  const found = new Set<string>();
  while (queue.length > 0) {
    const file = queue.pop()!;
    if (found.has(file)) continue;
    found.add(file);
    for (const [, specifier] of readFileSync(file, "utf8").matchAll(/(?:from|import)\s+["']([^"']+)["']/g)) {
      const imported = resolve(file, specifier);
      if (imported) queue.push(imported);
    }
  }
  // The Kitchen passes the content through; what matters is whether anything shows it.
  return [...found].filter((file) => !file.startsWith(join(src, "kitchen")) && !file.startsWith(join(src, "generated"))).sort();
}

it("gives the browser's Kitchen the content without Pairings' citations or Ingredients' essays, and nothing else changed", async () => {
  const result = await loadKitchen(join(process.cwd(), "content"));
  if (!result.ok) throw new Error("content errors");
  const { content } = result.kitchen;

  const browser = browserContent(content);

  expect(browser.pairings.every(({ citations }) => citations.length === 0)).toBe(true);
  expect(browser.ingredients.every(({ essay }) => essay === "")).toBe(true);
  expect(browser).toEqual({
    ...content,
    ingredients: content.ingredients.map((ingredient) => ({ ...ingredient, essay: "" })),
    pairings: content.pairings.map((pairing) => ({ ...pairing, citations: [] })),
  });
});

it("never reads an Ingredient's essay or a Pairing's citations in the browser, which doesn't have them", () => {
  const files = browserFiles();
  expect(files.length).toBeGreaterThan(10);
  // A Recipe's safety guidance cites its sources and is shown in the browser; that's `guidance.citations`.
  // Comments may name them; only code reads them.
  const failures = files.flatMap((file) =>
    readFileSync(file, "utf8")
      .split("\n")
      .flatMap((line, i) => {
        if (/^\s*(\/\/|\/?\*)/.test(line)) return [];
        return /\bessay\b/.test(line) || /(?<!guidance\.)\bcitations\b/.test(line) ? [`${relative(process.cwd(), file)}:${i + 1}`] : [];
      }),
  );

  expect(failures).toEqual([]);
});
