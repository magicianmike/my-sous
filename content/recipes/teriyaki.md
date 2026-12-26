---
serves: 2
time: { prep: 5, cook: 10 }
fills:
  protein: chicken-thigh
  sauce: soy-sauce
  mirin: mirin
  vegetable: [cabbage, carrot]
  garnish: scallion
ingredients:
  - slot: protein
    amount: 12 oz / 350 g
    for:
      chicken-thigh: { amount: "2", name: "boneless chicken thighs, skin on", note: "about 12 oz / 350 g in all" }
      chicken-breast: { amount: 12 oz / 350 g, name: chicken breast, note: butterflied to an even thickness }
      salmon: { amount: "2", name: salmon fillets, note: "skin on, about 6 oz / 170 g each" }
  - slot: sauce
    amount: 1½ tbsp
    for:
      soy-sauce: { amount: 1½ tbsp, name: soy sauce }
  - { name: sake, amount: 1½ tbsp }
  - slot: mirin
    amount: 1½ tbsp
    for:
      mirin: { amount: 1½ tbsp, name: mirin }
  - { name: sugar, amount: 2 tsp }
  - slot: vegetable
    amount: about 2 cups
    for:
      cabbage: { amount: 2 cups, name: cabbage, note: finely shredded }
      carrot: { amount: ½ cup, name: carrot, note: finely julienned }
      bell-pepper: { amount: ¼ cup, name: bell pepper, note: finely julienned }
  - slot: garnish
    amount: a little
    for:
      scallion: { amount: "1", name: scallion, note: thinly sliced }
      sesame-seeds: { amount: 1 tsp, name: toasted sesame seeds }
      ginger: { amount: a little, name: ginger, note: finely grated }
  - { name: cooked rice, amount: to serve }
steps:
  - text: Stir the {sauce}, sake, {mirin} and sugar together until the sugar dissolves. There's no garlic or ginger in it.
  - text: If the {protein} is uneven, butterfly it to an even thickness, and prick the skin in a few places with the tip of a knife, so the sauce gets in.
    safety: { slot: protein, about: handling }
  - text: Heat a non-stick frying pan over medium heat, with no oil. Cook it skin side down for 3 to 4 minutes, until golden, then turn it and cook about 3 minutes more. Blot up the fat in the pan with a paper towel, since it stops the sauce from clinging.
  - text: When it's nearly cooked through, pour in the sauce, shake the pan and cover it for 30 seconds. Uncover and cook, turning it, until the sauce reduces to a thick glaze.
    safety: { slot: protein, about: cooking }
  - text: Rest it for a few minutes, slice it, and lay it over the {vegetable}. Pour over the sauce, scatter over the {garnish}, and serve it with rice.
image:
  file: teriyaki.webp
  alt: "Sliced teriyaki chicken thighs over shredded cabbage and carrot, scattered with scallion, with a bowl of rice."
  provenance:
    made: ai-generated
    model: GPT-6 (OpenAI)
    prompt: "A natural, editorial food photograph of Japanese teriyaki chicken for two on a plain ceramic plate, seen from about 45 degrees: two boneless, skin-on chicken thighs, golden and glazed with a glossy dark teriyaki sauce, sliced into thick strips, laid over a mound of finely shredded raw cabbage and thin julienned carrot, scattered with thinly sliced scallion, a little sauce pooled on the plate, with a small plain bowl of white rice beside it, on a matte worn wood surface, soft daylight from the left, shallow depth of field, muted natural colours, true to life, slightly imperfect, home-cooked. No people, no hands, no text, no packaging, no brand names. 3:2 landscape, subject centred with space around it, the top corners left clear. Match the light, surface, colour and style of the two attached reference images, but don't copy their subjects. Then: Move the bowl of rice lower and in from the edge, beside the plate, so both top corners of the frame are empty surface; keep everything else the same."
    date: "2026-12-25"
    review:
      date: "2026-12-25"
      matches: true
---
