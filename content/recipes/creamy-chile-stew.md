---
serves: 4
time: { prep: 60, cook: 45 }
image:
  file: creamy-chile-stew.webp
  alt: Shredded chicken in a creamy yellow sauce over potatoes, with rice, egg and an olive.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Peruvian ají de gallina for four in a plain shallow bowl, seen from about 45 degrees: shredded chicken in a thick, creamy, pale yellow sauce over slices of boiled potato, with a mound of white rice, half a hard-boiled egg and a black olive on top, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects. Then: Remove the chopped green herbs from the rice and the sauce; keep everything else exactly the same."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  protein: chicken-breast
  heat: aji-amarillo
  aromatic: [onion, garlic]
  nuts: pecans
  cheese: parmesan
  garnish: olives
ingredients:
  - slot: protein
    amount: about 1 lb / 450 g
    for:
      chicken-breast: { amount: about 1 lb / 450 g, name: boneless chicken breast }
      chicken-thigh: { amount: about 1 lb / 450 g, name: boneless chicken thighs }
  - slot: heat
    amount: "4"
    for:
      aji-amarillo: { amount: "4", name: ají amarillo, note: "seeds and veins removed; or 4 tbsp paste" }
  - slot: aromatic
    amount: for the sauce
    for:
      onion: { amount: "1", name: onion, note: finely chopped }
      garlic: { amount: 4 cloves, note: minced }
  - slot: nuts
    amount: 1 to 2 oz / 30 to 60 g
    for:
      pecans: { amount: 1 to 2 oz / 30 to 60 g, name: pecans }
      almonds: { amount: 1 to 2 oz / 30 to 60 g, name: almonds }
  - { name: white bread, amount: 4 slices, note: crusts removed }
  - { name: ground cumin, amount: a pinch }
  - { name: vegetable oil, amount: 1 tbsp }
  - slot: cheese
    amount: 3½ oz / 100 g
    note: grated
    for:
      parmesan: { amount: 3½ oz / 100 g, name: Parmesan, note: grated }
  - { name: evaporated milk, amount: a splash }
  - { name: salt and black pepper, amount: to taste }
  - { name: floury potatoes, amount: "4" }
  - { name: eggs, amount: "2" }
  - { name: cooked white rice, amount: to serve }
  - slot: garnish
    amount: a few
    for:
      olives: { amount: "4", name: black olives }
steps:
  - text: Simmer the {protein} in a pot of salted water over medium heat until cooked through, about 25 minutes. Lift it out, keep the broth, and shred the meat when it's cool enough to handle.
    safety: { slot: protein, about: cooking }
  - text: Soak the bread in about a cup of the broth, then mash or blend it smooth.
  - text: Fry the {heat}, {aromatic} and {nuts} lightly in the oil with the cumin until the onion is soft, then blend them with the soaked bread until smooth.
  - text: Pour the sauce back into the pan, add the shredded {protein} and a little broth, and simmer, stirring, until thick and creamy. Stir in the {cheese} and the evaporated milk as you turn off the heat, and season it.
  - text: Meanwhile, boil the potatoes in their skins in well-salted water until tender, and boil the eggs until the yolks are firm. Slice both.
  - text: Serve the stew over slices of potato, with rice, a slice or two of egg and the {garnish}.
---
