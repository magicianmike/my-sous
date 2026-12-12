---
serves: 4
time: { prep: 30, cook: 80 }
# A placeholder until the reviewed image arrives.
image:
  file: stuffed-vegetables.png
  alt: A placeholder, the drawings of tomato, bell pepper, rice, mint and feta in a row.
  provenance:
    made: placeholder
    date: "2026-12-11"
fills:
  vegetable: [tomato, bell-pepper]
  rice: rice
  aromatic: [onion, garlic]
  herb: [parsley, mint]
  garnish: feta
ingredients:
  - slot: vegetable
    amount: about 12
    for:
      tomato: { amount: 8 large, name: ripe tomatoes }
      bell-pepper: { amount: "4", name: green bell peppers, note: "or red or yellow, for sweeter ones" }
  - slot: aromatic
    amount: for the filling
    for:
      onion: { amount: "2", name: red onions, note: finely chopped }
      garlic: { amount: 2 cloves, note: finely chopped }
  - { name: olive oil, amount: ½ cup / 120 ml, note: divided }
  - slot: rice
    amount: 1¼ cups / 250 g
    for:
      rice: { amount: 1¼ cups / 250 g, name: short-grain rice such as arborio }
  - { name: tomato paste, amount: 2 tbsp }
  - { name: sugar, amount: 1 tsp }
  - slot: herb
    amount: a small bunch of each
    for:
      parsley: { amount: a small bunch, name: parsley, note: chopped }
      mint: { amount: a small bunch, name: mint, note: chopped }
  - { name: potatoes, amount: "3", note: cut into wedges }
  - { name: salt and pepper, amount: to taste }
  - slot: protein
    amount: 8 oz / 225 g
    note: "ground; optional"
  - slot: garnish
    amount: 4 oz / 115 g
    for:
      feta: { amount: 4 oz / 115 g, name: feta }
steps:
  - text: Heat the oven to 350°F / 180°C. Cut the tops off the {vegetable} and keep them as lids. Scoop the flesh out of the tomatoes and blend it with the tomato paste, sugar, half the olive oil, and salt and pepper. Stand the hollowed {vegetable} in a baking dish.
  - text: Cook the {aromatic} in a little of the oil until soft, adding the {protein} and cooking it until browned. Stir in the {rice} until it turns translucent, add half the tomato sauce and simmer for 5 minutes; the rice finishes in the oven.
  - text: Off the heat, stir in the {herb} and season the filling well.
  - text: Fill the {vegetable} about three-quarters full, since the rice swells, and put the lids back on. Tuck the potatoes in between, and pour the rest of the sauce and oil over, spooning a little extra over the peppers, which are drier than the tomatoes.
  - text: Cover the dish with foil and bake for an hour, then uncover it and bake for another 15 to 20 minutes, until the rice is tender, any meat is cooked through and the tops are browned.
    safety: { slot: protein, about: cooking }
  - text: Let them settle for a while, and serve them warm with the {garnish} on top.
---
