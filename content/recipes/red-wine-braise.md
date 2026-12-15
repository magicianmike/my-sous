---
serves: 6
time: { prep: 25, cook: 160 }
fills:
  protein: beef
  wine: red-wine
  aromatic: [onion, garlic]
  fat: bacon
  stock: beef-stock
  herbs: [thyme, bay-leaf]
  vegetable: [mushrooms, carrot]
ingredients:
  - { name: vegetable oil, amount: 1 tbsp }
  - slot: fat
    amount: 5 oz / 150 g
    note: cut into lardons
    for:
      bacon: { amount: 5 oz / 150 g, name: slab bacon, note: cut into lardons }
  - slot: protein
    amount: 3 lb / 1.4 kg
    note: "cut into 2 in / 5 cm pieces"
    for:
      beef: { amount: 3 lb / 1.4 kg, name: boneless beef chuck, note: "cut into 2 in / 5 cm pieces" }
  - slot: aromatic
    amount: "1"
    note: chopped
    for:
      onion: { amount: "2", name: yellow onions, note: finely chopped }
      garlic: { amount: 4 cloves, name: garlic, note: chopped }
  - { name: plain flour, amount: ¼ cup / 30 g }
  - slot: wine
    amount: 3 cups / 750 ml
    for:
      red-wine: { amount: 3 cups / 750 ml, name: dry red wine, note: "a Pinot Noir, from Burgundy if you can" }
  - slot: stock
    amount: 2 cups / 500 ml
    note: low-salt
  - slot: herbs
    amount: a few sprigs
    for:
      thyme: { amount: 4 sprigs, name: thyme }
      bay-leaf: { amount: "2", name: bay leaves }
  - { name: parsley stems, amount: "4" }
  - { name: butter, amount: 2 tbsp }
  - slot: vegetable
    amount: 1 lb / 450 g
    note: cut into bite-sized pieces
    for:
      mushrooms: { amount: 1 lb / 450 g, name: cremini mushrooms, note: quartered }
      carrot: { amount: "2", name: carrots, note: "cut into ½ in / 1 cm pieces" }
  - { name: pearl onions, amount: 1 lb / 450 g, note: peeled }
  - { name: salt and black pepper, amount: to taste }
  - { name: chopped parsley, amount: to serve }
steps:
  - text: Heat the oil in a large, heavy pot over medium-high heat and cook the {fat} until golden, about 7 minutes. Lift it out with a slotted spoon.
  - text: Pat the {protein} dry, season it, and brown it well in the fat in batches, then lift it out.
    safety: { slot: protein, about: handling }
  - text: Cook the {aromatic} in the pot until soft, about 5 minutes. Sprinkle in the flour and cook it for 2 minutes.
  - text: Pour in the {wine} and {stock}, scraping up the browned bits, then return the meat and bacon with the {herbs} and parsley stems, tied in a bundle.
  - text: Bring it to a boil, then cover it and braise it gently on the stove, or in a 325°F / 160°C oven, for about 2 hours, until the meat is tender.
    safety: { slot: protein, about: cooking }
  - text: Meanwhile, brown the {vegetable} and pearl onions in the butter over medium-high heat for 10 to 12 minutes, and stir them in for the last 30 minutes.
  - text: Take out the herb bundle, season it, and serve it scattered with parsley, with mashed potatoes or bread for the sauce.
image:
  file: red-wine-braise.webp
  alt: "Boeuf bourguignon in a cast iron pot: beef, bacon, mushrooms, pearl onions and carrot in a dark wine sauce, with parsley."
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of boeuf bourguignon in a plain enamelled cast iron pot, seen from overhead: tender chunks of beef in a glossy, deep red-brown wine sauce with browned lardons of bacon, quartered cremini mushrooms, small pearl onions and pieces of carrot, scattered with chopped parsley, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-14"
    review:
      date: "2026-12-14"
      matches: true
---
