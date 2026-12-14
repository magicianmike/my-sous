---
serves: 2
time: { prep: 20, cook: 15 }
image:
  file: stir-fried-noodles.webp
  alt: Pad Thai with shrimp, with chopped peanuts, lime wedges and chile flakes on the side.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of pad Thai with shrimp for two on a plain plate, seen from about 45 degrees: flat rice noodles glazed reddish-brown with tamarind sauce, pink shrimp, scrambled egg, small pieces of fried tofu, bean sprouts and garlic chives, with chopped roasted peanuts, lime wedges and a small pile of dried chile flakes on the side of the plate, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects. Then: Move the chopped peanuts off the noodles into a small pile on the side of the plate, beside the chile flakes; keep everything else exactly the same."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  noodles: rice-noodles
  sauce: [tamarind, fish-sauce]
  aromatic: [garlic, shallot]
  protein: shrimp
  acid: lime
  heat: dried-chile
  garnish: peanuts
ingredients:
  - slot: noodles
    amount: 4 oz / 115 g
    for:
      rice-noodles: { amount: 4 oz / 115 g, name: dried medium rice noodles }
  - slot: sauce
    amount: about 4 tbsp
    for:
      tamarind: { amount: 2 tbsp, name: tamarind paste }
      fish-sauce: { amount: 2 tbsp, name: fish sauce }
  - { name: palm sugar or light brown sugar, amount: 2 tbsp, note: for the sauce }
  - { name: neutral oil, amount: 3 tbsp, note: divided }
  - slot: protein
    amount: 6 oz / 170 g
    for:
      shrimp: { amount: 6 oz / 170 g, name: medium shrimp, note: peeled and deveined }
  - slot: aromatic
    amount: about 2 tbsp
    note: finely chopped
    for:
      garlic: { amount: 2 cloves, note: finely chopped }
      shallot: { amount: "1", name: shallot, note: finely chopped }
  - { name: fried firm tofu, amount: 3 oz / 85 g, note: "in small pieces; optional" }
  - { name: eggs, amount: "2" }
  - { name: bean sprouts, amount: 1 cup / 100 g }
  - { name: garlic chives, amount: a small handful, note: "cut into 1-inch / 2.5 cm lengths" }
  - slot: acid
    amount: to serve
    for:
      lime: { amount: "1", name: lime, note: cut into wedges }
  - slot: heat
    amount: to serve
    for:
      dried-chile: { amount: to taste, name: dried chile flakes }
  - slot: garnish
    amount: a small handful
    for:
      peanuts: { amount: 3 tbsp, name: roasted peanuts, note: coarsely chopped }
steps:
  - text: Stir the {sauce} with the sugar in a small pan over low heat until the sugar dissolves, then taste it; it should be sour, sweet and salty at once. Tamarind varies, so adjust it as you go.
  - text: Boil the {noodles} until they're pliable but still a little firm, about 6 minutes, then drain them well.
  - text: Heat 1 tbsp oil in a wok or large skillet over high heat and stir-fry the {protein} until pink and opaque, about 2 minutes. Set it aside.
    safety: { slot: protein, about: cooking }
  - text: Add the rest of the oil, the {aromatic} and the tofu, and stir-fry for a few seconds until fragrant. Add the {noodles}, the sauce and a splash of water, and toss until the noodles are soft and have taken up the sauce.
  - text: Push the noodles to one side, crack the eggs into the space and scramble them until nearly set, then fold them through the noodles.
  - text: Return the {protein}, add the bean sprouts and garlic chives, and toss for about a minute, until hot. Serve it with the {acid}, {heat} and {garnish} on the side, so each person can season their own.
---
