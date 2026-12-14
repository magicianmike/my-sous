---
serves: 4
time: { prep: 15, cook: 0 }
image:
  file: chopped-salad.webp
  alt: A bowl of finely diced tomato and cucumber salad with onion and parsley.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of a Moroccan tomato and cucumber salad for four in a plain shallow bowl, seen from about 45 degrees: small, even dice of red tomato and green-skinned cucumber with finely chopped onion and chopped parsley, glistening with olive oil and lemon juice, on a matte linen surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  vegetable: [tomato, cucumber]
  aromatic: onion
  herb: parsley
  acid: lemon
ingredients:
  - slot: vegetable
    amount: about 1¾ lb / 800 g
    note: "seeded and cut into ¼-inch / 0.5 cm dice"
    for:
      tomato: { amount: 6 medium, name: ripe tomatoes, note: "seeded and cut into ¼-inch / 0.5 cm dice" }
      cucumber: { amount: 1 medium, name: cucumber, note: "seeded and cut into ¼-inch / 0.5 cm dice" }
  - slot: aromatic
    amount: 1 small
    note: finely chopped
    for:
      onion: { amount: 1 small, name: onion, note: finely chopped }
  - slot: herb
    amount: 2 tbsp
    note: chopped
    for:
      parsley: { amount: 2 tbsp, name: chopped parsley }
  - { name: olive oil, amount: 2 tbsp }
  - slot: acid
    amount: 1 tbsp
    for:
      lemon: { amount: 1 tbsp, name: lemon juice }
  - { name: salt and pepper, amount: to taste }
  - { name: honey, amount: 1 tsp, note: "optional, if the tomatoes aren't sweet" }
  - slot: garnish
    amount: a pinch
steps:
  - text: Seed the {vegetable} and cut it into small, even dice, about ¼ inch / 0.5 cm.
  - text: Toss it in a bowl with the {aromatic}, the {herb}, the olive oil, the {acid}, and salt and pepper. If your tomatoes aren't sweet, a teaspoon of honey balances the sharpness.
  - text: Chill it until you serve it, finish with {garnish}, and serve it beside grilled or slow-cooked dishes. It's best the day it's made.
---
