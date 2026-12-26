---
serves: 4
time: { prep: 20, cook: 10 }
fills:
  protein: chicken-thigh
  sauce: fish-sauce
  acid: lime
  herbs: [mint, cilantro]
  aromatic: shallot
  heat: dried-chile
  lettuce: lettuce
ingredients:
  - slot: protein
    amount: 1 lb / 450 g
    note: minced
    for:
      chicken-thigh: { amount: 1 lb / 450 g, name: boneless chicken thighs, note: finely chopped or minced }
      chicken-breast: { amount: 1 lb / 450 g, name: chicken breast, note: finely chopped or minced }
      pork: { amount: 1 lb / 450 g, name: minced pork }
      beef: { amount: 1 lb / 450 g, name: minced beef }
  - { name: water, amount: 3 tbsp }
  - slot: sauce
    amount: 2 tbsp
    note: plus more to taste
    for:
      fish-sauce: { amount: 2 tbsp, name: fish sauce, note: plus more to taste }
  - slot: acid
    amount: 2 tbsp
    note: plus more to taste
    for:
      lime: { amount: 2 tbsp, name: lime juice, note: "from about 1 lime, plus more to taste" }
  - slot: aromatic
    amount: ¼ cup
    note: thinly sliced
    for:
      shallot: { amount: "2", name: shallots, note: thinly sliced }
      scallion: { amount: "3", name: scallions, note: thinly sliced }
  - slot: herbs
    amount: 1 cup in all
    note: coarsely chopped
    for:
      mint: { amount: ½ cup, name: mint leaves, note: coarsely chopped }
      cilantro: { amount: ½ cup, name: cilantro, note: coarsely chopped }
  - { name: uncooked sticky rice, amount: 2 tbsp, note: for toasted rice powder }
  - slot: heat
    amount: ½ to 1 tsp
    for:
      dried-chile: { amount: ½ to 1 tsp, name: dried chile flakes }
  - slot: lettuce
    amount: 1 head
    for:
      lettuce: { amount: 1 head, name: butter lettuce, note: leaves separated }
  - { name: cooked sticky rice, amount: to serve }
steps:
  - text: Toast the sticky rice in a dry pan over medium heat, shaking it, until golden brown, then grind it medium-fine in a mortar or spice grinder.
  - text: If the {protein} isn't minced, chop it finely with a sharp knife or in a food processor.
    safety: { slot: protein, about: handling }
  - text: Heat a pan over high heat and add the water; it should sizzle at once. Add the meat and cook it, stirring to break it up, until cooked through, then tip it into a bowl.
    safety: { slot: protein, about: cooking }
  - text: Season it with the {sauce} and {acid}, then taste, and add more of either until it's salty and sour in balance.
  - text: Stir in the {aromatic}, {herbs}, toasted rice and {heat}.
  - text: Serve it warm, with the cool {lettuce} leaves to wrap it in and sticky rice.
image:
  file: larb.webp
  alt: "Chicken larb with mint, cilantro and shallot in a shallow bowl, with butter lettuce leaves and a bowl of sticky rice."
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Thai chicken larb for four in a plain shallow bowl, seen from about 45 degrees: warm, finely minced cooked chicken dressed with lime and fish sauce, tossed with thinly sliced shallot, plenty of chopped mint and cilantro, flecks of dried chile flakes and coarse toasted ground rice, with a few cupped leaves of butter lettuce beside it and a small plain bowl of sticky rice, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects. Then: Remove the lime wedge; keep everything else the same. Then: Move the bowl of sticky rice lower and in from the edge, beside the larb, so both top corners of the frame are empty surface; keep everything else the same."
    date: "2026-12-25"
    review:
      date: "2026-12-25"
      matches: true
---
