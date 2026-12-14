---
serves: 10
time: { prep: 5, cook: 15 }
image:
  file: skillet-cornbread.webp
  alt: Golden cornbread in a cast iron skillet, one wedge cut.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Southern buttermilk cornbread in a black cast iron skillet, seen from about 45 degrees: a round, golden-brown cornbread with crisp, deep brown edges, one wedge cut and lifted out a little to show the yellow, crumbly inside, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects. Then: Zoom out a little so the whole skillet, handle included, sits well inside the frame, with the top corners left clear; keep everything else exactly the same."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  cornmeal: cornmeal
  buttermilk: buttermilk
  eggs: eggs
  fat: bacon
ingredients:
  - slot: fat
    amount: 2 to 3 tbsp
    for:
      bacon: { amount: 2 to 3 tbsp, name: bacon grease }
  - slot: cornmeal
    amount: 1 cup / 150 g
    for:
      cornmeal: { amount: 1 cup / 150 g, name: plain cornmeal, note: not self-rising }
  - { name: all-purpose flour, amount: ½ cup / 65 g }
  - { name: baking powder, amount: 1 tbsp }
  - { name: salt, amount: 1 tsp }
  - slot: buttermilk
    amount: 1½ cups / 360 ml
    for:
      buttermilk: { amount: 1½ cups / 360 ml, name: buttermilk }
  - slot: eggs
    amount: "1"
    for:
      eggs: { amount: "1", name: egg, note: well beaten }
  - { name: vegetable oil, amount: ¼ cup / 60 ml }
  - { name: sugar, amount: 1 tbsp, note: optional }
steps:
  - text: Put an 8- to 10-inch / 20 to 25 cm cast iron skillet in the oven and heat both to 450°F / 230°C. Coat the hot skillet with the {fat} and put it back in until the fat sizzles.
  - text: Whisk the {cornmeal}, flour, baking powder and salt in one bowl. In another, mix the {buttermilk}, {eggs}, oil and sugar, if you're using it, then stir in the dry ingredients until combined; a few lumps are fine.
  - text: Pour the thin batter into the sizzling skillet and bake until browned at the edges, 10 to 14 minutes.
    safety: { slot: eggs, about: cooking }
---
