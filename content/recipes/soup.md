---
serves: 2
time: { prep: 10, cook: 25 }
image:
  file: soup.webp
  alt: Soybean-paste stew with zucchini and tofu in an earthenware pot, topped with chile and scallion, with a bowl of rice beside it.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of doenjang jjigae for two in a small plain earthenware pot, seen from about 45 degrees: a cloudy, golden-brown soybean-paste broth with pieces of zucchini and soft cubes of white tofu, topped with a pinch of red chile flakes, a few slices of green chile and sliced scallion, with no meat or seafood, and a plain bowl of steamed white rice beside it, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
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
