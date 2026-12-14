---
serves: 4
time: { prep: 20, cook: 40 }
image:
  file: eggs-in-sauce.webp
  alt: Small meatballs and four poached eggs in a thick tomato sauce, scattered with herbs, with bread beside the pan.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of a Moroccan kefta and egg tagine for four in a wide plain pan, seen from overhead: small beef meatballs in a thick red tomato sauce, four eggs poached in hollows with set whites and soft yolks, scattered with chopped parsley and cilantro, with a round loaf of bread beside the pan, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects. Then: Zoom out a little and turn the pan so its handle points to the right and stays inside the frame, with clear space around the pan and the top corners left clear; keep everything else exactly the same."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  eggs: eggs
  vegetable: tomato
  aromatic: [onion, garlic, cumin, paprika]
  protein: beef
  heat: chile
  herb: [parsley, cilantro]
ingredients:
  - slot: protein
    amount: 1 lb / 450 g
    for:
      beef: { amount: 1 lb / 450 g, name: ground beef, note: "or half beef and half lamb" }
  - slot: aromatic
    amount: for the meatballs and the sauce
    for:
      onion: { amount: 1 medium, name: onion, note: "grated; a third for the meatballs" }
      garlic: { amount: 3 cloves, note: finely chopped }
      cumin: { amount: 2 tsp, name: ground cumin, note: "½ tsp for the meatballs" }
      paprika: { amount: 2½ tsp, name: sweet paprika, note: "1 tsp for the meatballs" }
  - slot: herb
    amount: a small bunch
    for:
      parsley: { amount: 4 tbsp, name: chopped parsley, note: half for the meatballs }
      cilantro: { amount: 4 tbsp, name: chopped cilantro, note: half for the meatballs }
  - { name: salt, amount: 1½ tsp, note: divided }
  - { name: black pepper, amount: ½ tsp, note: divided }
  - { name: olive oil, amount: 3 tbsp }
  - slot: vegetable
    amount: about 2 lb / 900 g
    for:
      tomato: { amount: 2 lb / 900 g, name: ripe tomatoes, note: "grated, the skins thrown away" }
  - slot: heat
    amount: to taste
    for:
      chile: { amount: 1 or 2, name: fresh chiles, note: optional }
  - slot: eggs
    amount: "4"
    for:
      eggs: { amount: "4", name: eggs }
  - { name: bread, amount: to serve }
steps:
  - text: Mix the {protein} with a third of the onion, half the {herb}, 1 tsp of the paprika, ½ tsp of the cumin, ¾ tsp salt and ¼ tsp pepper, and shape it into small meatballs, about 1 inch / 2.5 cm across. Wash your hands and the board after handling the raw meat.
    safety: { slot: protein, about: handling }
  - text: Warm the oil in a wide pan over medium heat and cook the rest of the onion until soft. Add the garlic and cook for a minute, until fragrant, without letting it burn.
  - text: Add the {vegetable}, the rest of the cumin and paprika, the rest of the salt and pepper, and the {heat}. Simmer, crushing the tomatoes with a spoon, until it's a thick, fragrant sauce, about 20 minutes; add a splash of water if it gets too thick.
  - text: Add the meatballs, cover, and simmer until they're cooked through, 8 to 10 minutes.
    safety: { slot: protein, about: cooking }
  - text: Make four hollows in the sauce and crack the {eggs} into them, taking care not to break the yolks. Cover and cook until the whites are firm and the yolks are beginning to set, 4 to 5 minutes, or longer for firm yolks.
    safety: { slot: eggs, about: cooking }
  - text: Scatter over the rest of the {herb} and serve it straight away from the pan, with bread.
---
