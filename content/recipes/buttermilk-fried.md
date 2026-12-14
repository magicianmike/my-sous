---
serves: 4
time: { prep: 30, cook: 45 }
image:
  file: buttermilk-fried.webp
  alt: Pieces of golden, craggy buttermilk fried chicken, with a little hot sauce.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Southern buttermilk fried chicken for four on a plain platter, seen from about 45 degrees: bone-in pieces of chicken with a craggy, deep golden, crisp crust, with a small dish of red hot sauce beside them, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  protein: chicken-thigh
  soak: buttermilk
  heat: [hot-sauce, smoked-paprika]
  aromatic: thyme
ingredients:
  - slot: protein
    amount: about 3 lb / 1.4 kg
    note: in pieces
    for:
      chicken-thigh: { amount: about 3 lb / 1.4 kg, name: bone-in chicken thighs and drumsticks, note: skin on }
      chicken-breast: { amount: about 3 lb / 1.4 kg, name: bone-in chicken breasts, note: cut in half }
  - slot: soak
    amount: 4 cups / 950 ml
    for:
      buttermilk: { amount: 4 cups / 950 ml, name: full-fat buttermilk }
  - slot: heat
    amount: for the soak and the flour
    for:
      hot-sauce: { amount: 2 tbsp, name: hot sauce, note: for the soak }
      smoked-paprika: { amount: 4 tsp, name: smoked paprika, note: half for the soak and half for the flour }
  - slot: aromatic
    amount: 2 tsp
    for:
      thyme: { amount: 2 tsp, name: dried thyme, note: half for the soak and half for the flour }
  - { name: garlic powder and onion powder, amount: 1 tbsp each }
  - { name: kosher salt, amount: 1 tbsp, note: divided }
  - { name: black pepper, amount: 1 tbsp, note: divided }
  - { name: all-purpose flour, amount: 2 cups / 250 g }
  - { name: cornstarch, amount: ⅓ cup / 40 g }
  - { name: baking powder, amount: 2 tsp }
  - { name: vegetable oil, amount: for frying, note: about 3 inches / 8 cm deep }
steps:
  - text: Whisk the {soak} with the {heat} meant for it, half the {aromatic}, half the salt and pepper, and the garlic and onion powders. Add the {protein}, cover it, and refrigerate it for at least 4 hours, or overnight. Wash your hands and anything the raw chicken touched.
    safety: { slot: protein, about: handling }
  - text: Take it out of the fridge 30 minutes before frying. Heat the oil in a heavy, deep pot to 325°F / 165°C.
  - text: Whisk the flour, cornstarch, baking powder, the rest of the {heat}, {aromatic}, salt and pepper, then stir in about 4 tbsp of the soak to make craggy bits.
  - text: Lift each piece out of the soak, press it into the flour on all sides, and rest it on a rack for 5 minutes.
  - text: Fry 3 or 4 pieces at a time, keeping the oil between 325°F and 350°F / 165°C and 175°C, until deep golden and cooked through, 14 to 22 minutes depending on size. Drain them on a rack.
    safety: { slot: protein, about: cooking }
---
