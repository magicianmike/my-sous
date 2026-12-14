---
serves: 4
time: { prep: 45, cook: 20 }
image:
  file: fritters.webp
  alt: Golden zucchini fritters with a bowl of tzatziki.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Greek zucchini and feta fritters for four on a plain plate, seen from about 45 degrees: small golden-brown patties flecked with green zucchini and herbs, with a small bowl of thick white tzatziki beside them, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  vegetable: zucchini
  eggs: eggs
  herb: [mint, parsley]
  aromatic: [onion, scallion]
  garnish: feta
  sauce: tzatziki
ingredients:
  - slot: vegetable
    amount: 2 lb / 900 g
    for:
      zucchini: { amount: 2 lb / 900 g, name: zucchini, note: coarsely grated }
  - { name: salt, amount: 1 tsp }
  - slot: aromatic
    amount: for the mixture
    for:
      onion: { amount: 1 small, name: red onion, note: grated }
      scallion: { amount: "2", name: scallions, note: finely chopped }
  - slot: herb
    amount: 4 tbsp
    for:
      mint: { amount: 2 tbsp, name: chopped mint }
      parsley: { amount: 2 tbsp, name: chopped parsley }
  - slot: garnish
    amount: 1 cup / 150 g
    for:
      feta: { amount: 1 cup / 150 g, name: feta, note: crumbled }
  - slot: eggs
    amount: "2"
    for:
      eggs: { amount: "2", name: eggs, note: beaten }
  - { name: dry breadcrumbs, amount: about 1 cup / 100 g, note: as needed }
  - { name: black pepper, amount: to taste }
  - { name: olive oil, amount: for frying }
  - slot: sauce
    amount: 1 cup / 240 g
    for:
      tzatziki: { amount: 1 cup / 240 g, name: tzatziki, note: "cold, to serve" }
steps:
  - text: Toss the {vegetable} with the salt and leave it in a colander for about 30 minutes, then squeeze out as much water as you can with your hands.
  - text: Mix it with the {aromatic}, {herb}, {garnish}, {eggs} and pepper, then add breadcrumbs until the mixture holds its shape.
  - text: Heat enough olive oil to cover the bottom of a frying pan over medium-high heat. Shape the mixture into small patties and fry them in batches until golden outside and set in the middle, 3 to 4 minutes a side.
    safety: { slot: eggs, about: cooking }
  - text: Drain them on paper towels and serve them hot, with the cold {sauce} on the side.
---
