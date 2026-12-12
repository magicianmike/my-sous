---
serves: 4
time: { prep: 40, cook: 30 }
# A placeholder until the reviewed image arrives.
image:
  file: fresh-rolls.png
  alt: A placeholder, the drawings of rice paper, shrimp, lettuce, mint and hoisin in a row.
  provenance:
    made: placeholder
    date: "2026-12-11"
fills:
  wrapper: rice-paper
  protein: [pork, shrimp]
  vegetable: lettuce
  herb: [mint, thai-basil]
  sauce: hoisin
  garnish: peanuts
ingredients:
  - slot: protein
    amount: about 1 lb / 450 g in all
    for:
      pork: { amount: 8 oz / 225 g, name: pork belly or shoulder, note: in one piece }
      shrimp: { amount: 8 oz / 225 g, name: medium shrimp, note: peeled and deveined }
  - { name: salt, amount: 1 tsp }
  - slot: wrapper
    amount: "12"
    for:
      rice-paper: { amount: "12", name: rice paper sheets, note: "about 9 inches / 22 cm across" }
  - { name: thin rice vermicelli, amount: 3 oz / 85 g, note: cooked and drained }
  - slot: vegetable
    amount: 1 head
    for:
      lettuce: { amount: 1 head, name: soft green leaf lettuce, note: leaves separated }
  - slot: herb
    amount: a large handful
    for:
      mint: { amount: a small bunch, name: mint leaves }
      thai-basil: { amount: a handful, name: Thai basil leaves }
  - { name: garlic chives, amount: a small bunch, note: optional }
  - slot: sauce
    amount: ½ cup / 120 ml
    for:
      hoisin: { amount: ½ cup / 120 ml, name: hoisin sauce }
  - { name: garlic, amount: 2 cloves, note: "minced, for the dip" }
  - { name: neutral oil, amount: 1 tbsp }
  - { name: peanut butter, amount: 2 to 3 tbsp }
  - { name: water, amount: ½ cup / 120 ml }
  - slot: garnish
    amount: 2 tbsp
    for:
      peanuts: { amount: 2 tbsp, name: roasted peanuts, note: ground }
steps:
  - text: Put the {protein} into separate pans of lightly salted water, and wash your hands and the board after handling them raw.
    safety: { slot: protein, about: handling }
  - text: Simmer the {protein} gently until cooked through, the pork for 25 to 30 minutes and the shrimp for about 2 minutes, until opaque. Let them cool, then slice the pork as thinly as you can and halve the shrimp lengthways.
    safety: { slot: protein, about: cooking }
  - text: For the dip, warm the garlic in the oil over medium heat until fragrant, then stir in the {sauce}, peanut butter and water and simmer for a minute. It thickens as it cools. Top it with the {garnish}.
  - text: Dip a sheet of {wrapper} in warm water for a second or two and lay it on a board; it keeps softening as you work.
  - text: Lay some {vegetable}, a few noodles and some {herb} across the lower third, then the {protein}. Fold in the sides and roll it up tightly, laying in a few chives before the last turn so they stick out of one end. Keep finished rolls apart, or they stick together.
  - text: Serve them within a few hours, with the dip.
---
