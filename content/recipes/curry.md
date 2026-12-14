---
serves: 2
time: { prep: 10, cook: 20 }
image:
  file: curry.webp
  alt: Green curry with chicken, eggplant and Thai basil, with a bowl of rice beside it.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Thai green curry with chicken for two in a plain shallow bowl, seen from about 45 degrees: a pale green coconut curry with thin slices of chicken thigh and pieces of eggplant, a few torn makrut lime leaves, topped with fresh Thai basil leaves, with a plain bowl of steamed jasmine rice beside it, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects. Then: Move the bowl of rice down and in a little so it sits well inside the frame, with the top corners left clear; keep everything else exactly the same."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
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
