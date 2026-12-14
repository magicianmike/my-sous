---
serves: 2
time: { prep: 10, cook: 20 }
image:
  file: pasta-with-sauce.webp
  alt: Twisted trofie tossed with pesto, potato and green beans, topped with basil leaves.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of trofie with pesto for two in a plain shallow bowl, seen from overhead: short, twisted pasta coated in bright green pesto, with small cubes of tender potato and short lengths of green beans, topped with a few fresh basil leaves, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  sauce: pesto
  vegetable: [potato, green-beans]
  herb: basil
ingredients:
  - { name: trofie or trenette, amount: 7 oz / 200 g }
  - slot: vegetable
    amount: about 8 oz / 225 g
    note: cut small
    for:
      potato: { amount: "1 medium", name: potato, note: "peeled and cut into ½-inch / 1 cm cubes" }
      green-beans: { amount: 3 oz / 85 g, name: green beans, note: "trimmed and cut into 1½-inch / 4 cm lengths" }
  - slot: sauce
    amount: about ½ cup / 120 ml
    for:
      pesto: { amount: about ½ cup / 120 g, name: pesto }
      tomato-sauce: { amount: 1 cup / 240 ml, name: tomato sauce, note: warmed }
      walnut-sauce: { amount: about ½ cup / 120 g, name: walnut sauce }
  - slot: herb
    amount: a few leaves
    for:
      basil: { amount: a few, name: basil leaves }
  - slot: garnish
    amount: a small handful
  - { name: salt, amount: for the water }
steps:
  - text: Bring a large pot of water to the boil and salt it well. Add the {vegetable}, firmest first; potatoes need about 5 minutes' start.
  - text: Add the pasta and cook it until it's tender but still firm to the bite, as the packet says; the {vegetable} should be tender at the same time.
  - text: Meanwhile, put the {sauce} in a large, warm bowl and loosen it with 2 tablespoons of the cooking water.
  - text: Drain the pasta and the {vegetable}, keeping a cup of the water. Toss them with the {sauce} off the heat, adding a splash more water until it coats everything; heat dulls pesto.
  - text: Finish with {herb} and {garnish}, and serve it straight away.
---
