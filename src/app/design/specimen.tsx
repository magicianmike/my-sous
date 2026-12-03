"use client";

import { useState } from "react";
import { AddChip } from "@/components/AddChip";
import { AddToBasketButton } from "@/components/AddToBasketButton";
import { BasketIcon } from "@/components/BasketIcon";
import { linenClass } from "@/components/BasketSpread";
import { BasketTable } from "@/components/BasketTable";
import { Button, buttonClass } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { Combobox } from "@/components/Combobox";
import { Disclosure } from "@/components/Disclosure";
import { Docs, DocsIntro, DocsSection } from "@/components/Docs";
import { DishPolaroid } from "@/components/DishPolaroid";
import { EmptyMark } from "@/components/EmptyMark";
import { cardActionClass, CardBack, FlipCard } from "@/components/FlipCard";
import { IngredientMark } from "@/components/IngredientMark";
import { ListRow } from "@/components/ListRow";
import { MarkGroup } from "@/components/MarkGroup";
import { NewTabIcon } from "@/components/NewTabIcon";
import { Panel } from "@/components/Panel";
import { IngredientPhoto, Photo, type IngredientPhotoLook } from "@/components/Photo";
import { PhotoBanner } from "@/components/PhotoBanner";
import { Polaroid } from "@/components/Polaroid";
import { Readiness } from "@/components/Readiness";
import { ReadinessBoard } from "@/components/ReadinessBoard";
import { SectionHeading } from "@/components/SectionHeading";
import { StarterBaskets } from "@/components/StarterBaskets";
import { SegmentedControl } from "@/components/SegmentedControl";
import { MoonIcon, SunIcon } from "@/components/ThemeIcons";
import { Tooltip } from "@/components/Tooltip";
import { Toast } from "@/components/Toast";
import { TrayBar } from "@/components/TrayBar";
import { tiltOf } from "@/components/tilt";
import { palettes, prints } from "@/design/tokens";
import { COMBINATION_LIMIT } from "@/kitchen/kitchen";
import { PanIcon } from "../combination-tray";

export type SpecimenIngredient = IngredientPhotoLook;

/** The design system's specimen. Components get fixture props here, never the URL or the Kitchen. */
export function Specimen({ ingredients }: { ingredients: SpecimenIngredient[] }) {
  // Only shown here; choosing a theme for the page is the header's job.
  const [look, setLook] = useState<"light" | "dark">("light");
  const [tray, setTray] = useState(ingredients.slice(0, 2));
  const [turned, setTurned] = useState<string | null>(null);
  const [print, setPrint] = useState(false);
  const [toast, setToast] = useState(0);
  const [status, setStatus] = useState("");
  const [chosen, setChosen] = useState("");
  const [segment, setSegment] = useState("all");
  const [lemon, garlic] = [ingredients.find(({ id }) => id === "lemon")!, ingredients.find(({ id }) => id === "garlic")!];

  return (
    <>
      <Docs name="Design system">
        <DocsIntro>
          <h1>Design system</h1>
          <p className="muted">
            Every component below gets fixture props, so it renders the same here, in the app and in the Case Study. The{" "}
            <a href="/style-guide">style guide</a> says when to use each, and each one&rsquo;s states are in{" "}
            <a href="/storybook" target="_blank" rel="noopener noreferrer">
              Storybook
              <NewTabIcon />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </DocsIntro>
        <DocsSection
          id="colour"
          wide
          number={1}
          title="Colour"
          lead="The theme’s colours, then a print’s, which stay the same in both themes."
          visual={
            <div className="specimen-stage">
              <ul className="chips" aria-label="Colour tokens in the current theme">
                {Object.keys(palettes.light).map((token) => {
                  const name = token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
                  return (
                    <li key={token}>
                      <Chip
                        leading={<span aria-hidden="true" className="swatch" style={{ background: `var(--${name})` }} />}
                      >
                        {name}
                      </Chip>
                    </li>
                  );
                })}
              </ul>

              <p className="muted">Print colours, the same in both themes: a photo on a table doesn&rsquo;t change with the room.</p>
              <ul className="chips" aria-label="Print colour tokens">
                {Object.keys(prints).map((token) => {
                  const name = token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
                  return (
                    <li key={token}>
                      <Chip
                        leading={<span aria-hidden="true" className="swatch" style={{ background: `var(--${name})` }} />}
                      >
                        {name}
                      </Chip>
                    </li>
                  );
                })}
              </ul>
            </div>
          }
        >
          <p>Shows <code>palettes</code>, <code>prints</code>.</p>
        </DocsSection>

        <DocsSection
          id="type"
          number={2}
          title="Type"
          lead="Fraunces for what things are called, Nunito for everything you read and press."
          visual={
            <div className="specimen-stage">
              <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-display)", lineHeight: "var(--leading-tight)", margin: 0 }}>
                Lemon
              </p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", margin: 0 }}>Pairs well with</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", margin: 0 }}>Garlic</p>
              <p>Lemon&rsquo;s sharpness cuts through the richness of garlic cooked in oil or butter.</p>
              <p className="muted" style={{ fontSize: "var(--text-sm)" }}>
                Common in Southern Italian cooking.
              </p>
            </div>
          }
         />

        <DocsSection
          id="section-headings"
          wide
          number={3}
          title="Section headings"
          lead="An eyebrow from a kitchen’s or a menu’s language, the title in italics with its sign, and a count."
          visual={
            <div className="specimen-stage">
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                <SectionHeading
                  id="specimen-heading-section"
                  eyebrow="À la carte"
                  title="Suggestions"
                  Icon={PanIcon}
                  count={5}
                  countLabel="5 dishes"
                  level={3}
                />
                <SectionHeading
                  id="specimen-heading-spread"
                  eyebrow="Mise en place"
                  title="Your basket"
                  Icon={BasketIcon}
                  count={2}
                  limit={COMBINATION_LIMIT}
                  size="spread"
                  level={3}
                />
              </div>
            </div>
          }
        >
          <p>Shows <code>SectionHeading</code>.</p>
        </DocsSection>

        <DocsSection
          id="photo-banner"
          number={4}
          title="Photo banner"
          lead="A page’s top as a short strip of photo, its heading over it. In the app its title is the page’s h1."
          visual={
            <div className="specimen-stage">
              <PhotoBanner
                level={2}
                photo={<Photo image={lemon.image} width={1600} noted />}
                eyebrow="From 3 ingredients"
                title="Lemon"
                deck="A banner says what it pictures"
                renderTag={(className) => (
                  <a href="#specimen-banner" className={className}>
                    Pictured: Lemon →
                  </a>
                )}
              />
            </div>
          }
        >
          <p>Shows <code>PhotoBanner</code>, <code>Photo</code>.</p>
        </DocsSection>

        <DocsSection
          id="prints"
          number={5}
          title="Prints"
          lead="A polaroid, tilted and taped; it straightens under the pointer. One that turns over says more."
          visual={
            <div className="specimen-stage">
              <div className="actions" style={{ alignItems: "start", gap: "var(--space-6)", padding: "var(--space-5) 0" }}>
                <Polaroid tilt={tiltOf("lemon")} style={{ width: "var(--starter-min)" }}>
                  <span style={{ display: "block", aspectRatio: "4 / 3" }}>
                    <IngredientPhoto ingredient={lemon} />
                  </span>
                  <span style={{ textAlign: "center", fontFamily: "var(--font-display)", fontStyle: "italic" }}>Lemon</span>
                </Polaroid>
                <Polaroid paper={false} tilt={tiltOf("garlic")} lifted={print} style={{ width: "var(--starter-min)", aspectRatio: "5 / 6" }}>
                  <FlipCard
                    turned={print}
                    onTurn={setPrint}
                    front={
                      <>
                        <IngredientPhoto ingredient={garlic} />
                        <span style={{ textAlign: "center", padding: "var(--space-2)", fontFamily: "var(--font-display)", fontStyle: "italic" }}>
                          Garlic
                        </span>
                        <span className="visually-hidden">, turn over for more</span>
                      </>
                    }
                    back={
                      <CardBack label="Alliums" title="Garlic" onTurnBack={() => setPrint(false)}>
                        <p>A card&rsquo;s back says more, without leaving the screen.</p>
                      </CardBack>
                    }
                  />
                </Polaroid>
              </div>
            </div>
          }
        >
          <p>Shows <code>Polaroid</code>, <code>FlipCard</code>, <code>CardBack</code>, <code>tiltOf</code>.</p>
        </DocsSection>

        <DocsSection
          id="starter-baskets"
          wide
          number={6}
          title="Starter baskets"
          lead="An empty basket starts from one of these, one tap to fill it."
          visual={
            <div className="specimen-stage">
              <StarterBaskets
                baskets={[
                  { ingredients: [lemon, garlic], dishes: 3 },
                  { ingredients: ingredients.slice(0, 3), dishes: 1 },
                ]}
                onPick={(picked) => setStatus(`${picked.map(({ name }) => name).join(", ")} in your basket.`)}
                renderBrowse={(className) => (
                  <a href="#starter-baskets" className={className}>
                    Or start from scratch: browse every Ingredient →
                  </a>
                )}
              />
            </div>
          }
        >
          <p>Shows <code>StarterBaskets</code>.</p>
        </DocsSection>

        <DocsSection
          id="buttons"
          number={7}
          title="Buttons"
          lead="One action leads, solid; the rest are outlined; danger only takes something away."
          visual={
            <div className="specimen-stage">
              <div className="actions">
                <AddToBasketButton name="Garlic" />
                <Button>Remove</Button>
                <Button variant="quiet">Remove</Button>
                <Button aria-disabled="true">Undo swap</Button>
                <a href="#buttons" className={buttonClass("primary")}>
                  See what to make
                </a>
              </div>
            </div>
          }
        >
          <p>Shows <code>Button</code>, <code>buttonClass()</code>, <code>AddToBasketButton</code>.</p>
        </DocsSection>

        <DocsSection
          id="marks"
          wide
          number={8}
          title="Ingredient marks and chips"
          lead="An Ingredient’s drawing on its own wash, its name beside it or in a tooltip."
          visual={
            <div className="specimen-stage">
              <ul className="chips" aria-label="Ingredient marks">
                {ingredients.map((ingredient) => (
                  <li key={ingredient.id}>
                    <Chip colour={ingredient.colour} leading={<IngredientMark ingredient={ingredient} size="sm" />}>
                      {ingredient.name}
                    </Chip>
                  </li>
                ))}
              </ul>
              <div className="actions" style={{ marginTop: "var(--space-4)", alignItems: "center" }}>
                <IngredientMark ingredient={lemon} size="lg" />
                <IngredientMark ingredient={lemon} size="md" />
                <IngredientMark ingredient={lemon} size="sm" />
                <Tooltip label={lemon.name}>
                  <a href="#tooltip" className="mark-link mark-alone" aria-label={lemon.name}>
                    <IngredientMark ingredient={lemon} size="sm" />
                  </a>
                </Tooltip>
              </div>
            </div>
          }
        >
          <p>Shows <code>IngredientMark</code>, <code>Chip</code>, <code>Tooltip</code>.</p>
        </DocsSection>

        <DocsSection
          id="suggestion-parts"
          number={9}
          title="Suggestion parts"
          lead="Whether a Suggestion is ready, and where its Ingredients come from, always in words."
          visual={
            <div className="specimen-stage">
              <div className="actions" style={{ alignItems: "center" }}>
                <Readiness missing={0} />
                <Readiness missing={2} />
                <EmptyMark />
              </div>
              <div className="mark-groups" style={{ marginTop: "var(--space-4)" }}>
                <MarkGroup label="Yours" ingredients={[lemon, garlic]} />
                <MarkGroup
                  label="Suggested"
                  ingredients={ingredients.slice(2, 3)}
                  empty={{ count: 1, label: "1 part nothing pairs with yet" }}
                />
              </div>
            </div>
          }
        >
          <p>Shows <code>Readiness</code>, <code>MarkGroup</code>, <code>EmptyMark</code>.</p>
        </DocsSection>

        <DocsSection
          id="list-row"
          number={10}
          title="List row and disclosure"
          lead="A row for one thing, its action at the end, and more on request."
          visual={
            <div className="specimen-stage">
              <ListRow
                mark={<IngredientMark ingredient={garlic} />}
                title={<a href="#list-row">Garlic</a>}
                action={<AddToBasketButton name="Garlic" />}
              >
                <p>Lemon&rsquo;s sharpness cuts through the richness of garlic cooked in oil or butter.</p>
                <Disclosure summary="More" hiddenSummary="about lemon and garlic">
                  <p>Add the lemon off the heat or at the very end.</p>
                </Disclosure>
              </ListRow>
            </div>
          }
        >
          <p>Shows <code>ListRow</code>, <code>Disclosure</code>.</p>
        </DocsSection>

        <DocsSection
          id="panel"
          number={11}
          title="Panel"
          lead="A titled box for something that needs a decision."
          visual={
            <div className="specimen-stage">
              <Panel title="Not everything pairs yet" titleId="specimen-panel">
                <p>Chicken thigh and basil don&rsquo;t have a Pairing in MySous.</p>
                <div className="actions">
                  <Button variant="primary">Swap basil for cilantro</Button>
                </div>
              </Panel>
            </div>
          }
        >
          <p>Shows <code>Panel</code>.</p>
        </DocsSection>

        <DocsSection
          id="basket"
          wide
          number={12}
          title="Basket (Combination tray)"
          lead="Polaroids on linen: each turns over to say more, and the place for one more turns over to add one."
          visual={
            <div className="specimen-stage">
              <section className={`specimen-basket ${linenClass()}`} aria-labelledby="specimen-basket-heading">
                <SectionHeading
                  id="specimen-basket-heading"
                  eyebrow="Mise en place"
                  title="Your basket"
                  Icon={BasketIcon}
                  count={tray.length}
                  limit={COMBINATION_LIMIT}
                />
                <BasketTable
                  ingredients={tray}
                  limit={COMBINATION_LIMIT}
                  fit="column"
                  turned={turned}
                  onTurn={setTurned}
                  onRemove={(removed) => {
                    setTray(tray.filter(({ id }) => id !== removed.id));
                    setStatus(`${removed.name} removed from your basket, ${tray.length - 1} of ${COMBINATION_LIMIT}.`);
                  }}
                  renderBack={({ id, name }) => (
                    <CardBack
                      label="Ingredient"
                      title={name}
                      onTurnBack={() => setTurned(null)}
                      action={
                        <a href={`/ingredients/${id}`} className={cardActionClass()}>
                          Open page →
                        </a>
                      }
                    >
                      <p>The back of a card says more about its Ingredient.</p>
                    </CardBack>
                  )}
                  renderAdd={() => (
                    <CardBack label="Room for one more" onTurnBack={() => setTurned(null)}>
                      <p>The container puts a way to add an Ingredient here.</p>
                    </CardBack>
                  )}
                />
                <p role="status" className="visually-hidden">
                  {status}
                </p>
              </section>
            </div>
          }
        >
          <p>Shows <code>BasketTable</code>, <code>SectionHeading</code>, <code>linenClass()</code>.</p>
        </DocsSection>

        <DocsSection
          id="tray-bar"
          wide
          number={13}
          title="Tray bar"
          lead="The tray docks as this bar at the foot of the screen and opens as a screen of its own."
          visual={
            <div className="specimen-stage">
              <div className="specimen-tray">
                <TrayBar
                  ingredients={tray}
                  limit={COMBINATION_LIMIT}
                  onOpen={() => setStatus("The bar opens the tray.")}
                  action={seeWhatToMake}
                />
              </div>
              <p className="muted">Empty, it invites the Cook to start one.</p>
              <div className="specimen-tray">
                <TrayBar ingredients={[]} limit={COMBINATION_LIMIT} onOpen={() => setStatus("The bar opens the tray.")} />
              </div>
            </div>
          }
        >
          <p>Shows <code>TrayBar</code>.</p>
        </DocsSection>

        <DocsSection
          id="board"
          wide
          number={14}
          title="Board"
          lead="Dishes as polaroids, in columns by how close each is; each chip adds what a dish needs."
          visual={
            <div className="specimen-stage">
              <ReadinessBoard
                columns={[
                  { id: "specimen-ready", title: "Ready now", hint: "Your basket covers every part.", items: ["Pan sauce"] },
                  { id: "specimen-one", title: "One away", hint: "Add one Ingredient.", items: ["Gremolata"] },
                ]}
                itemKey={(name) => name}
                renderItem={(name) => (
                  <DishPolaroid
                    id={name}
                    photo={<Photo width={480} />}
                    renderName={(className) => (
                      <a href="#specimen-board" className={className}>
                        {name}
                      </a>
                    )}
                  >
                    {name === "Gremolata" && <AddChip ingredient={lemon} onAdd={() => setStatus("Lemon added to your basket.")} />}
                  </DishPolaroid>
                )}
              />
            </div>
          }
        >
          <p>Shows <code>ReadinessBoard</code>, <code>DishPolaroid</code>, <code>AddChip</code>.</p>
        </DocsSection>

        <DocsSection
          id="toast"
          number={15}
          title="Toast"
          lead="Shows each Combination change for a few seconds, then fades."
          visual={
            <div className="specimen-stage">
              <Toast key={toast} message="Garlic added to your basket, 2 of 4." />
              <Button onClick={() => setToast((n) => n + 1)}>Show again</Button>
            </div>
          }
        >
          <p>Shows <code>Toast</code>.</p>
        </DocsSection>

        <DocsSection
          id="segmented-control"
          number={16}
          title="Segmented control"
          lead="One choice from a few, side by side; icons alone where the labels are known."
          visual={
            <div className="specimen-stage">
              <SegmentedControl
                label="Show Pairings by reason"
                options={[
                  { value: "all", label: "All" },
                  { value: "contrast", label: "Contrast" },
                  { value: "tradition", label: "Tradition" },
                ]}
                value={segment}
                onChange={setSegment}
              />
              <p>With icons alone, as the header's theme switch; each label still names its segment.</p>
              <SegmentedControl
                label="Theme, as a specimen"
                iconsOnly
                options={[
                  { value: "light", label: "Light", icon: <SunIcon /> },
                  { value: "dark", label: "Dark", icon: <MoonIcon /> },
                ]}
                value={look}
                onChange={setLook}
              />
            </div>
          }
        >
          <p>Shows <code>SegmentedControl</code>.</p>
        </DocsSection>

        <DocsSection
          id="combobox"
          number={17}
          title="Combobox"
          lead="Search as you type, and arrow through the matches."
          visual={
            <div className="specimen-stage">
              <Combobox<SpecimenIngredient>
                label="Find an ingredient"
                search={(query) =>
                  query.trim() ? ingredients.filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase())) : []
                }
                getKey={({ id }) => id}
                getLabel={({ name }) => name}
                onChoose={({ name }) => setChosen(name)}
                countNoun={["ingredient", "ingredients"]}
                noMatch={(query) => `“${query}” isn’t in MySous yet.`}
              />
              {chosen && <p>Chose {chosen}.</p>}
            </div>
          }
        >
          <p>Shows <code>Combobox</code>.</p>
        </DocsSection>
      </Docs>
    </>
  );
}

const seeWhatToMake = (
  <a href="#combination-tray" className={buttonClass("primary")}>
    See what to make
  </a>
);
