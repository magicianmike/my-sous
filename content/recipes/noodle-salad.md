---
serves: 4
time: { prep: 30, cook: 15 }
image:
  file: noodle-salad.webp
  alt: A bowl of rice noodles with grilled pork, herbs, pickles and peanuts, with a small bowl of dipping sauce.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of a Vietnamese bowl of grilled pork with rice noodles for one, seen from about 45 degrees: thin white rice vermicelli, shredded lettuce, sliced cucumber, mint and perilla leaves, topped with caramelised grilled pork slices, pickled daikon and carrot, crushed peanuts and scallions in oil, with a small bowl of pale amber dipping sauce beside it, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  noodles: rice-noodles
  protein: pork
  aromatic: [shallot, garlic, lemongrass]
  vegetable: [lettuce, cucumber]
  herb: [mint, perilla]
  sauce: nuoc-cham
  acid: do-chua
  garnish: [peanuts, scallion]
ingredients:
  - slot: protein
    amount: 1½ lb / 680 g
    note: thinly sliced
    for:
      pork: { amount: 1½ lb / 680 g, name: pork shoulder, note: thinly sliced }
  - slot: aromatic
    amount: for the marinade
    for:
      shallot: { amount: 3 tbsp, name: minced shallot }
      garlic: { amount: 3 tbsp, name: minced garlic }
      lemongrass: { amount: 2 tbsp, name: minced lemongrass, note: "the tender inner stalk; optional" }
  - { name: sugar, amount: ¼ cup / 50 g }
  - { name: fish sauce, amount: 1½ tbsp }
  - { name: neutral oil, amount: 3 tbsp }
  - { name: black pepper, amount: ½ tbsp }
  - slot: noodles
    amount: 14 oz / 400 g
    for:
      rice-noodles: { amount: 14 oz / 400 g, name: thin round rice vermicelli }
  - slot: vegetable
    amount: for four bowls
    for:
      lettuce: { amount: 1 head, name: green leaf or butter lettuce, note: shredded }
      cucumber: { amount: 4 small, name: Persian cucumbers, note: sliced }
  - slot: herb
    amount: a large handful
    for:
      mint: { amount: a small bunch, name: mint leaves }
      perilla: { amount: a handful, name: perilla leaves, note: torn }
  - slot: acid
    amount: about ½ cup
    for:
      do-chua: { amount: about ½ cup, name: đồ chua }
  - slot: garnish
    amount: to scatter
    for:
      peanuts: { amount: ¼ cup, name: roasted peanuts, note: crushed }
      scallion: { amount: "2", name: scallions, note: "thinly sliced and stirred into 2 tbsp hot oil" }
  - slot: sauce
    amount: about 1 cup / 240 ml
    for:
      nuoc-cham: { amount: about 1 cup / 240 ml, name: nước chấm }
steps:
  - text: Mix the {aromatic}, sugar, fish sauce, oil and pepper, toss the {protein} in it, and marinate it in the fridge for at least 4 hours, or overnight. Wash your hands and the board after handling the raw meat.
    safety: { slot: protein, about: handling }
  - text: Cook the {noodles} as the packet says, then rinse them under cold water and drain them well.
  - text: Grill the {protein} over charcoal or under a hot broiler, turning it, until it's caramelised at the edges and cooked through.
    safety: { slot: protein, about: cooking }
  - text: Fill the bowls with the {noodles}, {vegetable} and {herb}, and top them with the {protein}, the {acid} and the {garnish}.
  - text: Serve them with the {sauce} to drizzle over as you eat; the noodles and greens are underseasoned without it.
---
