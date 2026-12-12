---
serves: 2
time: { prep: 10, cook: 20 }
# A placeholder until the reviewed image arrives.
image:
  file: curry.png
  alt: A placeholder, the drawings of green curry paste, coconut milk, chicken thigh, eggplant and Thai basil in a row.
  provenance:
    made: placeholder
    date: "2026-12-11"
fills:
  sauce: [green-curry-paste, coconut-milk]
  protein: chicken-thigh
  vegetable: eggplant
  aromatic: makrut-lime-leaves
  herb: thai-basil
ingredients:
  - { name: neutral oil, amount: 1 tbsp }
  - slot: sauce
    amount: 2 tbsp paste and 1¼ cups / 300 ml liquid
    for:
      green-curry-paste: { amount: 2 tbsp, name: green curry paste, note: "more or less, depending on the brand" }
      coconut-milk: { amount: 1¼ cups / 300 ml, name: coconut milk, note: "unsweetened; shake the can" }
  - slot: protein
    amount: 12 oz / 340 g
    note: thinly sliced
    for:
      chicken-thigh: { amount: 12 oz / 340 g, name: "boneless, skinless chicken thighs", note: thinly sliced }
  - { name: water or stock, amount: ½ cup / 120 ml }
  - slot: vegetable
    amount: about 8 oz / 225 g
    note: cut into bite-sized pieces
    for:
      eggplant: { amount: about 8 oz / 225 g, name: Thai or Japanese eggplant, note: cut into bite-sized pieces }
  - slot: aromatic
    amount: a few
    for:
      makrut-lime-leaves: { amount: "3", name: makrut lime leaves, note: "central vein torn out, leaves torn" }
  - { name: fish sauce, amount: 1 to 2 tsp, note: to taste }
  - { name: sugar, amount: ½ tsp }
  - slot: herb
    amount: a large handful
    for:
      thai-basil: { amount: a large handful, name: Thai basil leaves }
  - { name: steamed jasmine rice, amount: to serve }
steps:
  - text: Slice the {protein} thinly and set it aside, then wash your hands and the board.
    safety: { slot: protein, about: handling }
  - text: Heat the oil in a pot over medium-low heat. Add the {sauce}, starting with the paste and a few spoonfuls of the coconut milk, and fry it, stirring, until it smells fragrant, 2 to 3 minutes; turn the heat down if the paste starts to catch.
  - text: Add the {protein} and stir until it's coated, then pour in the rest of the coconut milk and the water and bring it to a gentle simmer.
  - text: Add the {vegetable} and the {aromatic}, and simmer until the {vegetable} is tender and the {protein} is cooked through, 8 to 10 minutes.
    safety: { slot: protein, about: cooking }
  - text: Taste it before you season it, since curry pastes differ in salt, then add fish sauce and sugar as it needs them. Stir in the {herb} as you turn off the heat, and serve it with rice.
---
