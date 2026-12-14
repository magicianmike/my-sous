---
serves: 2
time: { prep: 5, cook: 5 }
image:
  file: dressed-greens.webp
  alt: Halved baby bok choy on a plate, with oyster sauce and golden fried garlic spooned over.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of blanched baby bok choy for two, halved lengthways and laid on a plain plate, bright green and glossy, with dark oyster sauce spooned over and thin slices of pale golden fried garlic in a little oil on top, seen from about 45 degrees, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  vegetable: bok-choy
  sauce: oyster-sauce
  aromatic: garlic
ingredients:
  - slot: vegetable
    amount: about 12 oz / 340 g
    for:
      bok-choy: { amount: 12 oz / 340 g, name: bok choy, note: "halved or quartered lengthways, and washed well" }
      spinach: { amount: 10 oz / 285 g, name: spinach, note: washed well }
  - { name: salt, amount: 1 tsp, note: for the water }
  - { name: neutral oil, amount: 1½ tbsp }
  - slot: aromatic
    amount: 2 cloves
    for:
      garlic: { amount: 2 cloves, note: thinly sliced }
  - slot: sauce
    amount: 1½ tbsp
    for:
      oyster-sauce: { amount: 1½ tbsp, name: oyster sauce }
  - { name: toasted sesame oil, amount: a few drops, note: optional }
  - slot: acid
    amount: a little
  - slot: garnish
    amount: a pinch
steps:
  - text: Bring a pot of water to the boil with the salt and a few drops of the neutral oil. Blanch the {vegetable} until the stems are tender, 1 to 2 minutes, then drain it well and lay it on a plate.
  - text: Warm the rest of the oil in a small pan over medium heat and cook the {aromatic} until fragrant and pale gold, about a minute; garlic that goes past golden can turn bitter.
  - text: Spoon the {sauce} over the {vegetable}, pour over the {aromatic} with its oil and the sesame oil, and finish with {acid} and {garnish}.
---
