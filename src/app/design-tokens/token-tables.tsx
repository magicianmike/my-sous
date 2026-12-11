import { contrastRatio, motion, nonTextPairings, palettes, printTextPairings, prints, scales, textPairings } from "@/design/tokens";
import styles from "./token-tables.module.css";
import { kebab, tokenNotes } from "./token-notes";

type Kind = "size" | "leading" | "weight" | "tracking" | "length" | "radius" | "border" | "shadow" | "fill" | "duration" | "ease" | "plain";

/** Which of `scales` each table shows; anything not claimed here is a size, so a new token always appears. */
const GROUPS: Record<string, (name: string) => boolean> = {
  type: (name) => /^(text|leading|weight|tracking|underline)-/.test(name),
  spacing: (name) => name.startsWith("space-"),
  shape: (name) => /^(radius|border)-/.test(name),
  depth: (name) => /^(shadow|scrim)|^photo-shade$/.test(name),
  motion: (name) => /^ease-|^scale-arrive$|^toast-hold$/.test(name),
};

const kindOf = (name: string): Kind => {
  if (name.startsWith("text-")) return "size";
  if (name.startsWith("leading-")) return "leading";
  if (name.startsWith("weight-")) return "weight";
  if (name.startsWith("tracking-")) return "tracking";
  if (name.startsWith("radius-")) return "radius";
  if (name.startsWith("border-")) return "border";
  if (name.startsWith("shadow-")) return "shadow";
  if (name === "photo-shade" || name === "scrim") return "fill";
  if (name.startsWith("motion-")) return "duration";
  if (name.startsWith("ease-")) return "ease";
  if (/^(space-|underline|scrim-blur$|focus-)/.test(name) || /(rem|px|vw|\))$/.test(scales[name as keyof typeof scales] ?? "")) return "length";
  return "plain";
};

/** The token, shown as what it does. */
function Sample({ name, kind }: { name: string; kind: Kind }) {
  const value = `var(--${name})`;
  if (kind === "size") return <span className={styles.word} style={{ fontSize: value }}>Lemon</span>;
  if (kind === "leading")
    return (
      <span className={styles.lines} style={{ lineHeight: value }}>
        Lemon sharpens garlic cooked in oil, off the heat.
      </span>
    );
  if (kind === "weight") return <span className={styles.word} style={{ fontWeight: value }}>Lemon</span>;
  if (kind === "tracking") return <span className={styles.caps} style={{ letterSpacing: value }}>Mise en place</span>;
  if (kind === "length") return <span className={styles.bar} style={{ width: `min(${value}, 100%)` }} />;
  if (kind === "radius") return <span className={styles.corner} style={{ borderRadius: value }} />;
  if (kind === "border") return <span className={styles.edge} style={{ borderWidth: value }} />;
  if (kind === "shadow") return <span className={styles.tile} style={{ boxShadow: value }} />;
  if (kind === "fill") return <span className={`${styles.tile} ${styles.overPhoto}`} style={{ background: value }} />;
  if (kind === "duration") return <span className={styles.track}><span className={styles.dot} style={{ transitionDuration: value }} /></span>;
  if (kind === "ease") return <span className={styles.track}><span className={styles.dot} style={{ transitionTimingFunction: value }} /></span>;
  return null;
}

/** Tokens in rows under what they're for, as tokens.ts groups them: the name, its value, and what it does. */
async function Rows({ names, values }: { names: string[]; values: Record<string, string> }) {
  const notes = await tokenNotes();
  const grouped: { note: string; names: string[] }[] = [];
  for (const name of names) {
    const note = notes.get(name) ?? "";
    const last = grouped.at(-1);
    if (last && last.note === note) last.names.push(name);
    else grouped.push({ note, names: [name] });
  }
  return (
    <div className={styles.scroller} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Value</th>
            <th scope="col">
              <span className="visually-hidden">As it renders</span>
            </th>
          </tr>
        </thead>
        {grouped.map(({ note, names }) => (
          <tbody key={names[0]}>
            {note && (
              <tr>
                <th scope="rowgroup" colSpan={3} className={styles.note}>
                  {note}
                </th>
              </tr>
            )}
            {names.map((name) => (
              <tr key={name}>
                <td>
                  <code>--{name}</code>
                </td>
                <td className={styles.value}>{values[name]}</td>
                <td className={styles.sample}>
                  <Sample name={name} kind={kindOf(name)} />
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** One group of `scales`: type, spacing, shape, depth, motion, or (left out) every size. */
export function ScaleTokens({ group }: { group: keyof typeof GROUPS | "sizes" }) {
  const names = Object.keys(scales).filter((name) =>
    group === "sizes" ? !Object.values(GROUPS).some((claims) => claims(name)) : GROUPS[group](name),
  );
  const values: Record<string, string> = { ...scales, ...motion };
  return <Rows names={group === "motion" ? [...Object.keys(motion), ...names] : names} values={values} />;
}

const swatch = (colour: string) => <span className={styles.swatch} style={{ background: colour }} />;

/** The theme's colours, each in light and dark, under what it's for. */
export async function PaletteTokens() {
  const notes = await tokenNotes();
  return (
    <div className={styles.scroller} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Light</th>
            <th scope="col">Dark</th>
          </tr>
        </thead>
        <tbody>
          {(Object.keys(palettes.light) as (keyof typeof palettes.light)[]).map((key) => (
            <tr key={key}>
              <td>
                <code>--{kebab(key)}</code>
                <span className={styles.rowNote}>{notes.get(kebab(key))}</span>
              </td>
              <td className={styles.value}>
                {swatch(palettes.light[key])} {palettes.light[key]}
              </td>
              <td className={styles.value}>
                {swatch(palettes.dark[key])} {palettes.dark[key]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A print's colours, the same in both themes. */
export async function PrintTokens() {
  const notes = await tokenNotes();
  return (
    <div className={styles.scroller} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Value, in both themes</th>
          </tr>
        </thead>
        <tbody>
          {(Object.keys(prints) as (keyof typeof prints)[]).map((key) => (
            <tr key={key}>
              <td>
                <code>--{kebab(key)}</code>
                <span className={styles.rowNote}>{notes.get(kebab(key))}</span>
              </td>
              <td className={styles.value}>
                {swatch(prints[key])} {prints[key]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ratio = (fg: string, bg: string) => `${contrastRatio(fg, bg).toFixed(1)}:1`;

/** Each colour pair the tests hold to a contrast, with its ratio in each theme, set as it reads. */
export function ContrastPairs() {
  const row = (fg: string, bg: string, light: [string, string], dark: [string, string] | null, kind: string) => (
    <tr key={`${kind}-${fg}-${bg}`}>
      <td>
        <code>--{kebab(fg)}</code> on <code>--{kebab(bg)}</code>
      </td>
      <td>{kind}</td>
      <td className={styles.value}>
        <span className={styles.pair} style={{ color: light[0], background: light[1] }}>
          Aa
        </span>{" "}
        {ratio(...light)}
      </td>
      <td className={styles.value}>
        {dark && (
          <>
            <span className={styles.pair} style={{ color: dark[0], background: dark[1] }}>
              Aa
            </span>{" "}
            {ratio(...dark)}
          </>
        )}
      </td>
    </tr>
  );
  return (
    <div className={styles.scroller} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Pair</th>
            <th scope="col">Must reach</th>
            <th scope="col">Light</th>
            <th scope="col">Dark</th>
          </tr>
        </thead>
        <tbody>
          {textPairings.map(([fg, bg]) =>
            row(fg, bg, [palettes.light[fg], palettes.light[bg]], [palettes.dark[fg], palettes.dark[bg]], "4.5:1, text"),
          )}
          {nonTextPairings.map(([fg, bg]) =>
            row(fg, bg, [palettes.light[fg], palettes.light[bg]], [palettes.dark[fg], palettes.dark[bg]], "3:1, a control"),
          )}
          {printTextPairings.map(([fg, bg]) => row(fg, bg, [prints[fg], prints[bg]], null, "4.5:1, on a print"))}
        </tbody>
      </table>
    </div>
  );
}

/** The two typefaces, as the root layout loads them. */
export function Typefaces() {
  return (
    <div className={styles.scroller} tabIndex={0}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Typeface</th>
            <th scope="col">
              <span className="visually-hidden">As it renders</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>--font-display</code>
            </td>
            <td className={styles.value}>Fraunces, at its softest (SOFT 100, WONK 0)</td>
            <td className={styles.sample}>
              <span className={styles.word} style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>
                Your basket
              </span>
            </td>
          </tr>
          <tr>
            <td>
              <code>--font-text</code>
            </td>
            <td className={styles.value}>Nunito</td>
            <td className={styles.sample}>
              <span className={styles.word} style={{ fontFamily: "var(--font-text)" }}>
                See what to make
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
