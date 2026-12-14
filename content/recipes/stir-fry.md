---
serves: 2
time: { prep: 15, cook: 15 }
image:
  file: stir-fry.webp
  alt: A pork and green bean stir-fry in a wok, with dried chile and sliced scallions, and a bowl of rice beside it.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of a pork and green bean stir-fry for two in a plain carbon-steel wok, seen from about 45 degrees: green beans cut into short lengths and blistered in places, thin strips of browned pork glazed with soy sauce, thin slices of garlic and a few pieces of dark red dried chile, scattered with thinly sliced scallions, with a plain bowl of steamed white rice beside the wok, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  protein: pork
  vegetable: green-beans
  aromatic: garlic
  sauce: soy-sauce
  heat: dried-chile
  garnish: scallion
ingredients:
  - slot: protein
    amount: 8 oz / 225 g
    note: cut into thin strips
    for:
      pork: { amount: 8 oz / 225 g, name: boneless pork loin or shoulder, note: cut into thin strips }
  - { name: cornstarch, amount: 1 tsp }
  - { name: neutral oil, amount: 3 tbsp / 45 ml, note: divided }
  - slot: vegetable
    amount: about 12 oz / 340 g
    note: cut into bite-sized pieces
    for:
      green-beans: { amount: 12 oz / 340 g, name: green beans, note: "trimmed and cut into 2-inch / 5 cm lengths" }
  - slot: aromatic
    amount: 1 tbsp
    note: finely chopped
    for:
      garlic: { amount: 4 cloves, note: thinly sliced }
      ginger: { amount: a thumb-sized piece, note: peeled and finely chopped }
  - slot: sauce
    amount: 2 tbsp
    for:
      soy-sauce: { amount: 2 tbsp, name: light soy sauce, note: "1 tsp for the meat, the rest for the pan" }
  - { name: sugar, amount: ½ tsp }
  - slot: heat
    amount: to taste
    for:
      dried-chile: { amount: 4 to 6, name: dried chiles, note: "snipped into pieces, seeds shaken out" }
      sichuan-pepper: { amount: ½ tsp, name: Sichuan pepper, note: toasted and ground }
  - slot: garnish
    amount: a small handful
    for:
      scallion: { amount: "2", name: scallions, note: thinly sliced }
  - { name: steamed rice, amount: to serve }
steps:
  - text: Toss the {protein} with 1 tsp of the {sauce}, the cornstarch and 1 tsp oil, and leave it while you prepare the rest. Wash your hands and the board after handling the raw meat.
    safety: { slot: protein, about: handling }
  - text: Heat a wok or large skillet over high heat until it barely smokes. Add 1 tbsp oil and the {vegetable}, and stir-fry until blistered in places and tender at the edges, 5 to 6 minutes. Move the {vegetable} to a plate.
  - text: Add another 1 tbsp oil and the {protein} in one layer. Let it sear for a minute, then stir-fry it until browned and cooked through, 3 to 4 minutes in all, and set it aside on a clean plate.
    safety: { slot: protein, about: cooking }
  - text: Add the last of the oil, then the {aromatic} and {heat}, and stir for about 30 seconds, until fragrant. Don't let the chiles blacken, or they turn bitter.
  - text: Return the {vegetable} and {protein}, add the rest of the {sauce}, the sugar and 2 tbsp water, and toss until the sauce glazes everything, about a minute.
  - text: Scatter over the {garnish} and serve it straight away, over steamed rice.
---
