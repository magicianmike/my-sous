---
serves: 8
time: { prep: 15, cook: 55 }
image:
  file: hotdish.webp
  alt: Tater tot hotdish, golden tots over a filling of beef, corn and green beans.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Minnesota tater tot hotdish for eight in a plain ceramic baking dish, seen from about 45 degrees: neat rows of crisp, golden tater tots over a creamy filling of ground beef, sweet corn and green beans, with melted cheddar between the tots and one corner served out to show the filling, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects. Then: Zoom out a little so the whole baking dish sits well inside the frame with space around it and the top corners left clear; keep everything else exactly the same."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  protein: beef
  aromatic: onion
  vegetable: [sweet-corn, green-beans]
  sauce: [worcestershire-sauce, ketchup]
  potatoes: potato
  cheese: cheddar
ingredients:
  - { name: olive oil, amount: 1 tbsp }
  - slot: aromatic
    amount: "1"
    note: chopped
    for:
      onion: { amount: "1", name: yellow onion, note: chopped }
  - slot: protein
    amount: 1 lb / 450 g
    for:
      beef: { amount: 1 lb / 450 g, name: ground beef }
  - { name: salt and pepper, amount: to taste }
  - slot: vegetable
    amount: 2 cups
    for:
      sweet-corn: { amount: 1 cup / 150 g, name: sweet corn kernels, note: frozen is fine }
      green-beans: { amount: 1 cup / 120 g, name: cut green beans, note: frozen is fine }
  - { name: condensed cream of mushroom soup, amount: two 10½ oz / 298 g cans }
  - slot: sauce
    amount: to season
    for:
      worcestershire-sauce: { amount: 1 tbsp, name: Worcestershire sauce }
      ketchup: { amount: 2 tbsp, name: ketchup }
  - slot: potatoes
    amount: 32 oz / 900 g
    for:
      potato: { amount: 32 oz / 900 g, name: frozen tater tots }
  - slot: cheese
    amount: 1½ cups / 150 g
    for:
      cheddar: { amount: 1½ cups / 150 g, name: cheddar, note: shredded }
steps:
  - text: Heat the oven to 350°F / 180°C and grease a 9 × 13-inch / 23 × 33 cm baking dish.
  - text: Heat the oil in a large skillet and cook the {aromatic} until tender, about 3 minutes. Add the {protein} and cook, breaking it up, until no pink is left, then drain off the fat and season it.
    safety: { slot: protein, about: cooking }
  - text: Stir in the {vegetable}, the soup and the {sauce}, cook for 5 minutes, and spread it in the dish.
  - text: Arrange the {potatoes} over it in a single layer, straight from the freezer, and scatter over the {cheese}.
  - text: Bake until the tots are crisp and golden and the cheese is melted and bubbling, 40 to 45 minutes. Let it stand for 5 minutes before serving.
---
