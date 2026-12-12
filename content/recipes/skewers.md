---
serves: 2
time: { prep: 15, cook: 12 }
# A placeholder until the reviewed image arrives.
image:
  file: skewers.png
  alt: A placeholder, the drawings of chicken thigh, saffron, onion, lime and sumac in a row.
  provenance:
    made: placeholder
    date: "2026-12-11"
fills:
  protein: chicken-thigh
  aromatic: [saffron, onion]
  acid: lime
  sauce: yogurt
  garnish: sumac
ingredients:
  - slot: protein
    amount: 1 lb / 450 g
    note: "cut into 1½-inch / 4 cm pieces"
    for:
      chicken-thigh: { amount: 1 lb / 450 g, name: "boneless, skinless chicken thighs", note: "cut into 1½-inch / 4 cm pieces" }
  - slot: aromatic
    amount: enough to season the marinade
    for:
      saffron: { amount: ½ tsp, name: saffron threads, note: "ground and steeped in 3 tbsp water" }
      onion: { amount: ½ large, name: onion, note: thinly sliced }
      garlic: { amount: 2 cloves, note: crushed }
  - slot: sauce
    amount: ⅓ cup / 80 g
    for:
      yogurt: { amount: ⅓ cup / 80 g, name: plain yogurt }
  - slot: acid
    amount: 3 tbsp
    for:
      lime: { amount: 3 tbsp, name: lime juice, note: "2 for the marinade, 1 for basting" }
      lemon: { amount: 3 tbsp, name: lemon juice, note: "2 for the marinade, 1 for basting" }
  - { name: olive oil, amount: 1 tbsp }
  - { name: salt, amount: ¾ tsp }
  - { name: black pepper, amount: ¼ tsp, note: freshly ground }
  - { name: butter, amount: 1 tbsp, note: "melted, for basting" }
  - slot: herb
    amount: a small handful
  - slot: garnish
    amount: a good pinch
    for:
      sumac: { amount: a good pinch, name: sumac }
  - { name: steamed rice or flatbread, amount: to serve }
steps:
  - text: If the {aromatic} includes saffron, grind it to a powder and steep it in 3 tablespoons of water, keeping 2 tablespoons of the saffron water back for basting.
  - text: Toss the {protein} with the {aromatic}, the {sauce}, 2 tablespoons of the {acid}, the olive oil, salt and pepper. Cover it and marinate it in the fridge for at least 2 hours, or overnight. Wash your hands and the board after handling the raw meat.
    safety: { slot: protein, about: handling }
  - text: Heat a grill or broiler to high. Thread the {protein} onto skewers with a little room between the pieces, leaving the marinade behind.
  - text: Mix the melted butter with the rest of the {acid} and the saved saffron water. Grill the skewers, turning and basting them, until browned and cooked through, 10 to 12 minutes.
    safety: { slot: protein, about: cooking }
  - text: Rest them for a few minutes, then finish with {herb} and {garnish}, and serve them with rice or flatbread.
---
