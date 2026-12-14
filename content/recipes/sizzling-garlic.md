---
serves: 4
time: { prep: 10, cook: 10 }
image:
  file: sizzling-garlic.webp
  alt: Garlic shrimp in olive oil with smoked paprika and parsley, with bread.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Spanish garlic shrimp for four in a small plain shallow earthenware dish, seen from about 45 degrees: pink seared shrimp in golden olive oil with thin slices of pale golden garlic, dusted with deep red smoked paprika and scattered with chopped parsley, with a few slices of crusty bread beside the dish, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  protein: shrimp
  aromatic: garlic
  heat: smoked-paprika
  herb: parsley
ingredients:
  - slot: protein
    amount: 1 lb / 450 g
    note: peeled
    for:
      shrimp: { amount: 1 lb / 450 g, name: large raw shrimp, note: "peeled and deveined, about 20" }
  - { name: extra virgin olive oil, amount: ¼ cup / 60 ml }
  - slot: aromatic
    amount: 8 cloves
    for:
      garlic: { amount: 8 cloves, note: "2 left whole, 6 thinly sliced" }
  - slot: heat
    amount: ½ tsp
    for:
      smoked-paprika: { amount: ½ tsp, name: hot smoked paprika }
      dried-chile: { amount: ½ tsp, name: chile flakes }
  - slot: herb
    amount: a handful
    note: finely chopped
    for:
      parsley: { amount: a handful, name: parsley, note: finely chopped }
  - { name: salt and black pepper, amount: to taste }
  - { name: crusty bread, amount: to serve }
steps:
  - text: Pat the {protein} dry with paper towels, so it sears rather than steams, and season one side with salt and pepper.
  - text: Warm the oil with the 2 whole garlic cloves in a large frying pan over medium heat for about 2 minutes, to flavour it, then lift out the cloves.
  - text: Lay the {protein} in the pan in one layer, seasoned side down, and sear it about 1 minute a side, until pink, firm and opaque. Lift it out.
    safety: { slot: protein, about: cooking }
  - text: Lower the heat, add the sliced garlic and cook it gently for about a minute, until pale gold; don't let it brown.
  - text: Take the pan off the heat, stir in the {heat} and a pinch of salt, return the {protein} and toss.
  - text: Tip it into a dish with the garlicky oil, scatter over the {herb} and serve at once, with bread for the oil.
---
