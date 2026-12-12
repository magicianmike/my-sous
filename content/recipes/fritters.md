---
serves: 4
time: { prep: 45, cook: 20 }
# A placeholder until the reviewed image arrives.
image:
  file: fritters.png
  alt: A placeholder, the drawings of zucchini, eggs, mint, feta and tzatziki in a row.
  provenance:
    made: placeholder
    date: "2026-12-11"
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
