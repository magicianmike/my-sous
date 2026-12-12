---
serves: 2
time: { prep: 10, cook: 25 }
# A placeholder until the reviewed image arrives.
image:
  file: soup.png
  alt: A placeholder, the drawings of doenjang, zucchini, garlic, gochugaru and scallion in a row.
  provenance:
    made: placeholder
    date: "2026-12-11"
fills:
  sauce: doenjang
  vegetable: zucchini
  aromatic: garlic
  heat: [gochugaru, chile]
  garnish: scallion
ingredients:
  - { name: water, amount: 3 cups / 720 ml, note: "ideally the water from rinsing rice" }
  - { name: dried anchovies, amount: a small handful, note: "for the stock; optional" }
  - { name: dried kelp (dashima), amount: "a 2-inch / 5 cm square", note: "for the stock; optional" }
  - slot: sauce
    amount: 2 to 3 tbsp
    for:
      doenjang: { amount: 2 tbsp and 1 tsp, name: doenjang, note: more or less to taste }
      miso: { amount: 2 to 3 tbsp, name: miso }
  - slot: vegetable
    amount: about 8 oz / 225 g
    note: "cut into ½-inch / 1 cm pieces"
    for:
      zucchini: { amount: "1 small", name: zucchini, note: "cut into ½-inch / 1 cm pieces" }
  - slot: protein
    amount: 4 oz / 115 g
    note: thinly sliced or bite-sized
  - { name: firm tofu, amount: 7 oz / 200 g, note: "cut into ½-inch / 1 cm cubes" }
  - slot: aromatic
    amount: 1 tsp
    note: finely chopped
    for:
      garlic: { amount: 1 tsp, name: chopped garlic }
  - slot: heat
    amount: to taste
    for:
      gochugaru: { amount: ½ tsp, name: gochugaru }
      chile: { amount: "1", name: green chile, note: "sliced; optional" }
  - slot: garnish
    amount: a small handful
    for:
      scallion: { amount: "1", name: scallion, note: sliced }
  - { name: steamed rice, amount: to serve }
steps:
  - text: Simmer the water with the anchovies and kelp for 10 minutes, if you're using them, then lift them out.
  - text: Take the pot off the heat and stir in the {sauce}, pressing it against the side of the pot until it dissolves. Bring it back to a simmer.
  - text: Add {protein} and the {vegetable} and simmer for 5 minutes, until the {vegetable} is tender and anything raw is cooked through.
    safety: { slot: protein, about: cooking }
  - text: Add the tofu and the {aromatic}, and simmer for another 5 minutes; garlic added too early can turn the stew bitter.
  - text: Taste for salt, scatter over the {heat} and {garnish}, and serve it with rice.
---
