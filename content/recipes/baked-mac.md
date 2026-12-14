---
serves: 8
time: { prep: 15, cook: 45 }
image:
  file: baked-mac.webp
  alt: Baked mac and cheese with a golden, bubbling cheddar top.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Southern baked mac and cheese for eight in a plain ceramic baking dish, seen from about 45 degrees: elbow macaroni set in a creamy cheddar custard under a bubbling, golden-brown cheese top with crisp edges, one corner served out to show the creamy inside, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  cheese: cheddar
  eggs: eggs
  aromatic: paprika
  heat: hot-sauce
ingredients:
  - { name: elbow macaroni, amount: 12 oz / 340 g }
  - { name: unsalted butter, amount: ¼ cup / 55 g, note: melted }
  - slot: cheese
    amount: 4 cups / 400 g
    note: shredded
    for:
      cheddar: { amount: 4 cups / 400 g, name: sharp cheddar, note: "shredded, divided" }
  - slot: eggs
    amount: "2"
    for:
      eggs: { amount: "2", name: large eggs, note: at room temperature }
  - { name: evaporated milk, amount: 12 oz / 354 ml }
  - { name: whole milk, amount: ¾ cup / 180 ml }
  - { name: sour cream, amount: ½ cup / 120 g }
  - slot: aromatic
    amount: ½ tsp
    for:
      paprika: { amount: ½ tsp, name: paprika }
  - { name: ground mustard, amount: ½ tsp }
  - slot: heat
    amount: a dash
    for:
      hot-sauce: { amount: a dash, name: hot sauce }
  - { name: salt, amount: 1 tsp }
  - { name: black pepper, amount: ¼ tsp }
steps:
  - text: Heat the oven to 350°F / 180°C and grease a 9 × 13-inch / 23 × 33 cm baking dish.
  - text: Boil the macaroni in salted water for a minute or two less than the packet says, drain it well, and toss it while it's hot with the butter and three quarters of the {cheese}.
  - text: Whisk the {eggs}, evaporated milk, milk, sour cream, {aromatic}, mustard, {heat}, salt and pepper, and stir it into the macaroni.
  - text: Pour it into the dish, top it with the rest of the {cheese}, and bake until set in the middle and bubbling at the edges, 30 to 35 minutes.
    safety: { slot: eggs, about: cooking }
  - text: Let it rest for 10 minutes before serving, so it sets but stays creamy.
---
