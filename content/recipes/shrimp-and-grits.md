---
serves: 4
time: { prep: 10, cook: 30 }
fills:
  grits: grits
  shrimp: shrimp
  aromatic: [scallion, garlic]
  acid: lemon
  fat: bacon
  stock: chicken-stock
  heat: hot-sauce
ingredients:
  - { name: water, amount: 4 cups / 950 ml }
  - { name: salt, amount: 1 tsp, note: plus more for the shrimp }
  - slot: grits
    amount: 1 cup / 160 g
    for:
      grits: { amount: 1 cup / 160 g, name: old-fashioned or stone-ground grits }
  - { name: cream cheese, amount: 2 oz / 55 g }
  - { name: unsalted butter, amount: 2 tbsp }
  - slot: fat
    amount: 4 slices
    for:
      bacon: { amount: 4 slices, name: bacon, note: chopped }
  - slot: aromatic
    amount: a little
    for:
      scallion: { amount: "5", name: scallions, note: "thinly sliced, plus more to finish" }
      garlic: { amount: 4 cloves, name: garlic, note: minced }
  - slot: shrimp
    amount: 1 lb / 450 g
    for:
      shrimp: { amount: 1 lb / 450 g, name: large shrimp, note: peeled and deveined }
  - { name: black pepper, amount: ½ tsp }
  - { name: all-purpose flour, amount: 3 tbsp }
  - slot: stock
    amount: 1 cup / 240 ml
    for:
      chicken-stock: { amount: 1 cup / 240 ml, name: chicken stock, note: or seafood stock }
  - slot: acid
    amount: "1"
    for:
      lemon: { amount: "1", name: lemon, note: juiced }
  - slot: heat
    amount: a few dashes
    for:
      hot-sauce: { amount: a few dashes, name: hot sauce }
      dried-chile: { amount: ½ tsp, name: dried chile flakes }
steps:
  - text: Bring the water to a boil in a large pot with the salt, then whisk in the {grits} slowly, so they don't lump. Turn the heat to low, cover loosely and simmer, stirring often, for 20 to 25 minutes, until silky and tender; stone-ground grits can take up to an hour. Stir in the cream cheese and butter, and keep them warm.
  - text: Meanwhile, cook the {fat} in a large frying pan over medium heat until crisp, lift it onto paper towels, and pour off all but about 2 tbsp of the fat.
  - text: Turn the heat to medium-high and cook the scallions from the {aromatic} for 3 to 4 minutes, then the garlic for about a minute.
  - text: Season the {shrimp} with salt and pepper and cook them for about 3 minutes, until pink and opaque, then lift them out. They turn rubbery fast, so don't let them go longer.
    safety: { slot: shrimp, about: cooking }
  - text: Whisk the flour into the {stock}, pour it into the pan and scrape up the bottom. Simmer it until it thickens, then stir in the {acid} and {heat}, return the shrimp, and season it.
  - text: Spoon the shrimp and sauce over the hot grits, and top them with the bacon and more scallion.
image:
  file: shrimp-and-grits.webp
  alt: "A bowl of creamy grits topped with seared shrimp, crisp bacon and scallion."
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of shrimp and grits for one in a plain wide shallow bowl, seen from about 45 degrees: creamy, silky white grits topped with pink seared shrimp in a light, glossy pan sauce, scattered with crisp chopped bacon and thinly sliced scallion, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-25"
    review:
      date: "2026-12-25"
      matches: true
---
