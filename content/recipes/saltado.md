---
serves: 4
time: { prep: 30, cook: 15 }
image:
  file: saltado.webp
  alt: Beef stir-fried with red onion, tomato and fries, with white rice.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Peruvian lomo saltado for four on a plain plate, seen from about 45 degrees: strips of seared beef stir-fried with chunky red onion, tomato wedges and slices of orange ají amarillo, glossy with soy sauce and tossed with thick golden fries, with a few cilantro leaves on top and a mound of white rice beside it on the plate, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  protein: beef
  aromatic: [onion, garlic]
  heat: aji-amarillo
  vegetable: tomato
  sauce: soy-sauce
  potatoes: potato
  herb: cilantro
ingredients:
  - slot: protein
    amount: 18 oz / 500 g
    note: cut into strips
    for:
      beef: { amount: 18 oz / 500 g, name: sirloin steak, note: cut into strips }
      chicken-breast: { amount: 18 oz / 500 g, name: boneless chicken breast, note: cut into strips }
  - slot: sauce
    amount: 4 tbsp
    for:
      soy-sauce: { amount: 4 tbsp, name: soy sauce }
  - { name: white vinegar, amount: 4 tbsp }
  - { name: ground cumin, amount: 1 tsp }
  - { name: black pepper, amount: 1 tsp, note: freshly ground }
  - { name: olive oil, amount: 2 tbsp }
  - slot: potatoes
    amount: 11 oz / 300 g
    for:
      potato: { amount: 11 oz / 300 g, name: floury potatoes, note: cut into thick fries }
  - { name: vegetable oil, amount: for frying }
  - slot: aromatic
    amount: to soften
    for:
      onion: { amount: "1", name: red onion, note: cut into chunky slices }
      garlic: { amount: 2 cloves, note: minced }
  - slot: heat
    amount: "1"
    for:
      aji-amarillo: { amount: "1", name: ají amarillo, note: "seeds and veins removed, finely sliced; or 1 tbsp paste" }
  - { name: beef stock, amount: ½ cup / 120 ml }
  - slot: vegetable
    amount: "2"
    for:
      tomato: { amount: "2", name: tomatoes, note: each cut into 8 wedges }
  - { name: dried oregano, amount: ¼ tsp }
  - slot: herb
    amount: a handful
    for:
      cilantro: { amount: a handful, name: cilantro leaves }
  - { name: salt, amount: to taste }
  - { name: cooked white rice, amount: to serve }
steps:
  - text: Fry the {potatoes} in hot vegetable oil until golden and crisp, then drain them on paper towels.
  - text: Toss the {protein} with the {sauce}, vinegar, cumin, pepper, a little salt and 1 tbsp of the olive oil, and leave it for 10 minutes. Wash your hands and anything the raw meat touched.
    safety: { slot: protein, about: handling }
  - text: Heat the rest of the olive oil in a wok or large frying pan over very high heat. Lift the {protein} out of the marinade and sear it, in batches so the pan stays hot, until browned, 4 to 5 minutes.
    safety: { slot: protein, about: cooking }
  - text: Add the {aromatic} and {heat} and stir-fry for a minute, moving the pan, then pour in the stock.
  - text: Add the {vegetable} and toss for 30 seconds, so it warms but keeps its shape, then add the oregano and the fries and toss once more.
  - text: Serve it at once, with white rice and the {herb} scattered over.
---
