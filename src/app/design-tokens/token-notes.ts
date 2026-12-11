import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * What each token is for, read from the comments beside it in tokens.ts at build time, so the page and the code
 * say the same thing. A `//` comment heads the tokens under it, until the next comment or a blank line; a `/** *\/`
 * comment describes the one field after it.
 */
export async function tokenNotes(): Promise<Map<string, string>> {
  const source = await readFile(join(process.cwd(), "src/design/tokens.ts"), "utf8");
  const notes = new Map<string, string>();
  let heading: string | null = null;
  let doc: string | null = null;
  let continuing = false;
  for (const raw of source.split("\n")) {
    const line = raw.trim();
    const comment = line.match(/^\/\/ (.*)$/);
    const docComment = line.match(/^\/\*\* (.*) \*\/$/);
    const entry = line.match(/^"?([\w-]+)"?: /);
    // A comment over several lines is one note; a new comment after tokens starts the next.
    if (comment) heading = continuing && heading ? `${heading} ${comment[1]}` : comment[1];
    else if (docComment) doc = docComment[1];
    else if (entry) {
      const note = doc ?? heading;
      if (note) notes.set(kebab(entry[1]), note);
      doc = null;
    } else heading = doc = null;
    continuing = !!comment;
  }
  return notes;
}

/** A token's name as a CSS custom property has it: `inkMuted` is `ink-muted`. */
export const kebab = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
