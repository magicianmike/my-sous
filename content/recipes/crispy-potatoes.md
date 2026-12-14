---
serves: 4
time: { prep: 10, cook: 25 }
image:
  file: crispy-potatoes.webp
  alt: Golden fried potatoes with red brava sauce, alioli and parsley.
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Spanish patatas bravas for four on a plain plate, seen from about 45 degrees: golden fried chunks of potato drizzled with smooth red brava sauce, with a dollop of pale alioli on top and a little chopped parsley, on a matte stone surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects."
    date: "2026-12-12"
    review:
      date: "2026-12-12"
      matches: true
fills:
  potatoes: potato
  sauce: brava-sauce
  cooling: alioli
  herb: parsley
ingredients:
  - slot: potatoes
    amount: 1½ lb / 700 g
    for:
      potato: { amount: 3 medium, name: potatoes, note: "about 1½ lb / 700 g, peeled and cut into ¾-inch / 2 cm pieces" }
  - { name: extra virgin olive oil, amount: ½ cup / 120 ml, note: for frying }
  - { name: sea salt, amount: a pinch }
  - slot: sauce
    amount: about ½ cup / 120 ml
    for:
      brava-sauce: { amount: about ½ cup / 120 ml, name: brava sauce, note: warm }
      romesco: { amount: about ½ cup / 120 g, name: romesco }
  - slot: cooling
    amount: about ¼ cup / 60 g
    for:
      alioli: { amount: about ¼ cup / 60 g, name: alioli }
  - slot: herb
    amount: a small handful
    note: chopped
    for:
      parsley: { amount: a small handful, name: parsley, note: chopped }
steps:
  - text: Heat the oil in a large frying pan over medium heat, add the {potatoes} and fry them, stirring every 3 to 4 minutes, until golden all over and tender inside, 20 to 25 minutes. Keep the heat at medium, no higher.
  - text: Lift them onto paper towels to drain, and salt them while they're hot.
  - text: Pile them onto a plate, drizzle over the warm {sauce}, add a dollop of {cooling} and scatter over the {herb}. Serve them hot.
    guidance:
      note: Alioli is made with a raw egg yolk, so make it with a pasteurized egg, keep it in the fridge at 40°F / 4°C or below, and don't leave it out for more than 2 hours.
      citations:
        - title: What You Need to Know About Egg Safety, U.S. Food and Drug Administration
          url: https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety
---
