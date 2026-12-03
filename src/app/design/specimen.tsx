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
import { DishPolaroid } from "@/components/DishPolaroid";
import { EmptyMark } from "@/components/EmptyMark";
import { cardActionClass, CardBack, FlipCard } from "@/components/FlipCard";
import { IngredientMark } from "@/components/IngredientMark";
import { ListRow } from "@/components/ListRow";
import { MarkGroup } from "@/components/MarkGroup";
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
  const [status, setStatus] = useState("");
  const [chosen, setChosen] = useState("");
  const [segment, setSegment] = useState("all");
  const [lemon, garlic] = [ingredients.find(({ id }) => id === "lemon")!, ingredients.find(({ id }) => id === "garlic")!];

  return (
    <>
      <h1>Design system</h1>
      <p className="muted">
        Every component below gets fixture props, so it renders the same here, in the app and in
        the Case Study. The <a href="/style-guide">style guide</a> says when to use each.
      </p>

      <h2>Colour</h2>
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

      <h2>Type</h2>
      <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-display)", lineHeight: "var(--leading-tight)", margin: 0 }}>
        Lemon
      </p>
      <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", margin: 0 }}>Pairs well with</p>
      <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", margin: 0 }}>Garlic</p>
      <p>Lemon&rsquo;s sharpness cuts through the richness of garlic cooked in oil or butter.</p>
      <p className="muted" style={{ fontSize: "var(--text-sm)" }}>
        Common in Southern Italian cooking.
      </p>

      <h2>Section headings</h2>
      <p className="muted">An eyebrow from a kitchen&rsquo;s or a menu&rsquo;s language, the title in italics with its sign, and a count.</p>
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

      <h2>Photo banner</h2>
      <p className="muted">A page&rsquo;s top as a short strip of photo, its heading over it. In the app its title is the page&rsquo;s h1.</p>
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

      <h2>Prints</h2>
      <p className="muted">A polaroid, tilted and taped; it straightens under the pointer. One that turns over says more.</p>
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

      <h2>Starter baskets</h2>
      <p className="muted">An empty basket starts from one of these, one tap to fill it.</p>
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

      <h2>Buttons</h2>
      <div className="actions">
        <AddToBasketButton name="Garlic" />
        <Button>Remove</Button>
        <Button variant="quiet">Remove</Button>
        <Button aria-disabled="true">Undo swap</Button>
        <a href="#buttons" className={buttonClass("primary")}>
          See what to make
        </a>
      </div>

      <h2>Ingredient marks and chips</h2>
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

      <h2>Suggestion parts</h2>
      <p className="muted">
        Whether a Suggestion is ready, and where its Ingredients come from, always in words.
      </p>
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

      <h2>List row and disclosure</h2>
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

      <h2>Panel</h2>
      <Panel title="Not everything pairs yet" titleId="specimen-panel">
        <p>Chicken thigh and basil don&rsquo;t have a Pairing in MySous.</p>
        <div className="actions">
          <Button variant="primary">Swap basil for cilantro</Button>
        </div>
      </Panel>

      <h2>Basket (Combination tray)</h2>
      <p className="muted">Polaroids on linen: each turns over to say more, and the place for one more turns over to add one.</p>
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

      <h2>Tray bar</h2>
      <p className="muted">The tray docks as this bar at the foot of the screen and opens as a screen of its own.</p>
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

      <h2>Board</h2>
      <p className="muted">Dishes as polaroids, in columns by how close each is; each chip adds what a dish needs.</p>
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

      <h2>Toast</h2>
      <p className="muted">Shows each Combination change for a few seconds, then fades.</p>
      <Toast message="Garlic added to your basket, 2 of 4." />

      <h2>Segmented control</h2>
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

      <h2>Combobox</h2>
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
    </>
  );
}

const seeWhatToMake = (
  <a href="#combination-tray" className={buttonClass("primary")}>
    See what to make
  </a>
);
