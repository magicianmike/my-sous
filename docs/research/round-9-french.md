# Research for round 9: French

A French Cuisine, with the five mother sauces and four dishes common in France. Each sauce is both a Formula with its Recipe and an Ingredient that names it (`formula:`), so a dish that takes one, as the croque monsieur takes béchamel, links to how to make it: a nested Formula.

- **Sauces:** béchamel, velouté, espagnole, sauce tomate and hollandaise.
- **Dishes:** Red wine braise (boeuf bourguignon), Onion soup (soupe à l'oignon gratinée), Ratatouille and Croque monsieur.
- **New Ingredients:** butter, milk, chicken stock, beef stock, red wine, Gruyère, ham, Dijon mustard, nutmeg, bay leaf and tarragon, and the five sauces.

## Method

- Every URL cited here was fetched and read during this research. Quotes are verbatim, as the fetch tool returned them. "(paraphrase)" marks text that isn't.
- The classical sauces come from Escoffier's own 1907 English edition, in the public domain, and from three cooking schools' guides. The dishes come from recipe pages.
- The existing Tomato sauce stays as it is, an Italian-style sauce of garlic, olive oil and basil. Sauce tomate is its own Ingredient: it's made with salt pork, carrot, onion, stock and a roux, and its Formula would mislead as a link from the Italian one.
- Left out: herbes de Provence (the only page that loaded about it was Wikipedia, which ties it to no particular food; the ratatouille pages use fresh thyme and basil instead), a tarragon chicken (every page refused or was gone), a Dijon vinaigrette (the same), and gratin dauphinois (404 and 403).
- Refused or blocked: Saveur (bourguignon, ratatouille, onion soup, mother sauces), MasterClass, David Lebovitz, Delicious, Serious Eats, The Spruce Eats, Simply Recipes, Bon Appétit, Food & Wine and BBC Good Food. Williams-Sonoma's onion soup loaded only as navigation, so it isn't cited.
- No *Flavour Thesaurus*, *Flavor Bible* or compound data (ADR 0001).

## Sources

- **[ESC]** A Guide to Modern Cookery, A. Escoffier (1907; Project Gutenberg #71395). https://www.gutenberg.org/files/71395/71395-h/71395-h.htm
  - "The basic sauces: Espagnole, Velouté, Béchamel, Tomato, and Hollandaise."
  - "Warm sauces are of two kinds: the leading sauces, also called “mother sauces,” and the small sauces, which are usually derived from the first-named, and are generally only modified forms thereof."
  - 22, Espagnole: "One lb. of brown roux dissolved in a tall, thick saucepan with six quarts of brown stock or estouffade." "two lbs. of fresh tomatoes, roughly cut up, should be added, or an equivalent quantity of tomato purée, and about one lb. of _Mirepoix_"
  - 227, Matignon (and 228, Mirepoix, the same cut in dice): "Finely mince two medium carrots (the red part only), two onions, and two sticks of celery taken from the heart. Add one tablespoonful of raw lean ham, cut _paysanne-fashion_, a sprig of thyme, and half a leaf of bay, crushed."
  - 25, Velouté: "One lb. of pale roux (Formula 20), five quarts of white veal stock". 26: "it is diluted with white poultry stock."
  - 27, Allemande: "The yolks of 5 eggs." "1 quart of Velouté, well despumated." "½ the juice of a lemon." "¼ pint of mushroom liquor."
  - 106a, Suprême: "Put one and one-half pints of very clear poultry stock and one-quarter pint of mushroom cooking liquor into a sautépan."
  - 28, Béchamel: "1 lb. of white roux." "4½ quarts of boiling milk." "⅔ oz. of salt, 1 pinch of mignonette, and grated nutmeg, and 1 small sprig of thyme." "1 minced onion."
  - 29, Tomato: "5 oz. of salted breast of pork, rather fat." "6 oz. of carrots cut into cubes." "6 oz. of onions cut into cubes." "1 bay leaf and 1 small sprig of thyme." "5 oz. of flour." "10 lbs. of raw tomatoes" "2 quarts of white stock." "add the seasoning and a crushed clove of garlic"
  - 30, Hollandaise: "One and one-half lbs. of butter, the yolks of six eggs, one pinch of mignonette pepper and one-quarter oz. of salt, three tablespoonfuls of good vinegar." "The sauce is completed by a drop of lemon juice"
  - 62, Béarnaise: "one teaspoonful of chopped shallots, two oz. of chopped tarragon stalks, three oz. of chervil, some mignonette pepper, a pinch of salt, and four tablespoonfuls of vinegar." "add to this reduction the yolks of five eggs." "gradually combine with the yolks six oz. of melted butter."
  - 91, Mornay: "add two oz. of Gruyère and two oz. of grated Parmesan."
  - 104, Soubise: "Stew in butter two lbs. of finely-minced onions" "Now add one-half pint of thickened Béchamel"
  - 38a: "The “Bourguignonne” Sauce is composed of red-wine accompanied by aromatics, and reduced by half."
- **[ESCS]** How to Make the 5 Mother Sauces, Escoffier School of Culinary Arts. https://www.escoffier.edu/blog/recipes/how-to-make-the-five-mother-sauces/
  - Béchamel: 2 oz butter, 2 oz flour, 1 qt whole milk (paraphrase). "This sauce starts with a roux, a mixture of equal parts butter and flour cooked briefly to eliminate the raw flour taste and prepare it to absorb liquid." "If you've ever savored the golden, bubbling crust of a gratin or bitten into the crispy, buttery layers of a croque madame, then you've experienced the rich, velvety indulgence of Béchamel." "One of the most popular daughter sauces of Béchamel is Mornay, made by stirring in grated cheese—typically Gruyère, Parmesan, or Cheddar." "Another variation, Soubise sauce, is made by adding slow-cooked, pureed onions"
  - Velouté: butter, flour, celery, parsnip, onion, white stock; a sachet of bay, thyme, peppercorns and parsley stems (paraphrase). "A white roux is cooked just long enough to remove the raw flour taste, then blended with white stock—such as chicken, veal, or fish—to create a silky, delicately flavored sauce." "Once your Velouté is ready, you can transform it into Sauce Suprême by adding cream, creating a rich, velvety sauce often served with chicken." "A Sauce Vin Blanc, perfect for pairing with fish and seafood, is made by infusing Velouté with white wine"
  - Espagnole: "Unlike Béchamel and Velouté, which start with a light roux, Espagnole begins with a darker roux, cooked longer to develop a rich, nutty, toasted flavor." "It is then layered with mirepoix (diced onions, carrots, and celery), tomato paste, and finally, brown stock". Bordelaise, with red wine and shallots, is "a bold, savory complement to grilled steaks" (paraphrase, with quote).
  - Sauce tomate: olive oil, carrot, onion, bay, thyme, flour, tomatoes, stock (paraphrase). "Simmer for 90 minutes, stirring often to ensure the sauce does not burn." Sauce Provençale "is excellent served with grilled or pan-seared fish".
  - Hollandaise: 2 yolks, 1 tbsp lemon juice, ½ cup clarified butter, cayenne, salt (paraphrase). "Unlike the other mother sauces, it doesn't rely on a roux for thickening but instead comes together through emulsification, where butter is carefully incorporated into egg yolks to create a silky, velvety texture." "Continue to whisk gently as the sauce thickens. This should take about 10-15 minutes, and you want the sauce to reach a temperature of about 160°F (71°C)." "drizzled over tender asparagus or cascading over perfectly poached eggs in Eggs Benedict." Béarnaise: "a reduction of white wine vinegar, shallots, tarragon, and black peppercorns."
- **[MICH]** The 5 Mother Sauces of French Cuisine, Michelin Guide. https://guide.michelin.com/us/en/article/dining-in/mother-sauces-french-cuisine
  - Espagnole: "made by reducing a broth consisting of a brown roux (made by cooking clarified butter with flour for a longer duration instead of using regular whole butter), veal or beef stock, browned bones, pieces of red meat and vegetables." Its daughters are "spooned gloriously over steaks and other red meats".
  - Sauce tomate: "prepared by combining rendered pork fat from salty pork belly with a blend of carrots, onions, tomatoes, a roux and veal (or alternative meat) stock, and simmered in a medium-heat oven for two hours."
  - Hollandaise: "hollandaise sauce incorporates lemon juice and clarified butter (butter stripped of its milk solids) into egg yolks through whisking at low temperatures."
- **[EHL]** The 5 Mother Sauces of Classical Cuisine, Michel De Matteis (MOF), EHL. https://insights.ehl.edu/5-mother-sauces
  - Béchamel: "Optional aromatics such as bay leaf, nutmeg, onion, clove". "In classical cuisine, béchamel is often served with gently cooked foods such as fish, eggs, and steamed chicken."
  - Velouté: "Chicken and fish stock are the most traditional bases". "Velouté is most often served with poached or steamed fish and chicken". "With small additions like wine, lemon, or enriched cream finishes, it also becomes the starting point for several classical derivative sauces."
  - Espagnole: brown stock (beef or veal), mirepoix, tomato (paraphrase). "Espagnole is the darkest and most robust of the mother sauces". Served with beef, lamb, game and braises (paraphrase).
  - Sauce tomate: "Optional additions such as pork trimmings or bacon for depth". "The traditional French mother sauce for tomato involves a roux, salt pork, and a long simmer with veal stock."
  - Hollandaise: "At its core, Hollandaise is about balance. The butter provides richness, the egg yolks give body, and a small amount of acidity keeps the sauce from feeling heavy." Best with "Eggs, asparagus, fish, lighter meats."
- **[RTE-hollandaise]** Hollandaise Sauce, Nagi Maehashi, RecipeTin Eats. https://www.recipetineats.com/hollandaise-sauce/
  - "Use for Eggs Benedict and steamed asparagus, and it's also particularly spectacular with crustaceans such as lobster, crab, prawns/shrimp and scallops."
  - "Steamed Asparagus – the other classic way to serve Hollandaise Sauce;"
  - "Cayenne pepper – just a pinch, for a subtle touch of heat."
- **[RTE-bearnaise]** Béarnaise Sauce, Nagi Maehashi, RecipeTin Eats. https://www.recipetineats.com/bearnaise-sauce/
  - "Béarnaise Sauce is a stunning French sauce usually served with steak at fine dining restaurants and high-end steakhouses."
  - "Tarragon is the signature herb of Béarnaise, so you really can't substitute this!"
  - Infused vinegar of white wine, white wine vinegar, pepper, shallot and tarragon (paraphrase). "Serve over steak or pan seared salmon for a fine dining restaurant experience at home."
- **[FDA-eggs]** What You Need to Know About Egg Safety, U.S. Food and Drug Administration. https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety
  - "For recipes that call for eggs that are raw or undercooked when the dish is served — like Caesar salad dressing and homemade ice cream — use either shell eggs that have been treated to destroy _Salmonella_, by pasteurization or another approved method, or pasteurized egg products."
  - "Casseroles and other dishes containing eggs should be cooked to 160° F."
- **[PBS-croque]** Croque Monsieur, Martha Stewart, PBS Food. https://www.pbs.org/food/recipes/croque-monsieur
  - Béchamel of butter, flour, milk, nutmeg and Gruyère; bread, Dijon mustard, ham, Gruyère (paraphrase).
  - "Croque monsieur is a classic French sandwich." "Lightly brush 4 slices bread with mustard." "Divide ham evenly between bread, and sprinkle each with 2 tablespoons Gruyere." "Slather tops with the bechamel sauce, and sprinkle with remaining Gruyere"
- **[RTE-croque]** Croque Monsieur, Nagi Maehashi, RecipeTin Eats. https://www.recipetineats.com/croque-monsieur/
  - "Béchamel sauce, ham, cheese and a smear of Dijon mustard, grilled until it's oozing"
  - "A dash of nutmeg complements a béchamel beautifully."
  - "Gruyere is an Alpine cheese from Switzerland. It has a pleasantly sweet and nutty flavour, and melts well, making it an ideal choice for a Croque Monsieur."
  - "Alpine cheeses are relatively mild, so parmesan boosts the savoury oomph and saltiness"
  - Dijon: "Superb in any ham and cheese sandwich, and no exception here! It brings some welcome tang and another flavour layer to the sandwich"
  - "Traditionally Croque Monsieurs are served at bistros and are the type of thing you find as a casual lunchtime offering in France"
- **[RTE-onion]** French Onion Soup, Nagi Maehashi, RecipeTin Eats. https://www.recipetineats.com/french-onion-soup/
  - Butter, onions, dry white wine, flour, beef stock, bay, thyme; baguette and Gruyère (paraphrase).
  - "the soup itself is made with very few core ingredients: butter, onions, flour and stock/broth."
  - "The magic is in the caramelisation of the onions, cooked slowly for at least 40 minutes."
  - "French Onion Soup can be made with chicken or beef broth. It is more commonly made with beef stock, from what I have observed."
  - "100 g / 3.5 oz gruyere or mozzarella cheese, or other melting cheese of choice"
- **[RTE-bourg]** Beef Bourguignon (Beef Burgundy), Nagi Maehashi, RecipeTin Eats. https://www.recipetineats.com/beef-bourguignon-beef-burgundy/
  - Chuck, carrots, pearl onions, bay, thyme, pinot noir; mushrooms, bacon, butter, garlic, tomato paste, flour, beef stock, parsley (paraphrase).
  - "the wine called for is a Pinot Noir – the most famous variety of wine produced in the Burgundy region of France."
  - "Bacon is key for sauce seasoning, so don't skip it!"
  - "Thyme and bay leaves – Classic herb aromatics;"
- **[TT-bourg]** Boeuf Bourguignon, Tasting Table Test Kitchen. https://www.tastingtable.com/686771/boeuf-bourguignon-beef-stew-french-wine-bacon-one-pot/
  - "So just like its namesake, we recommend braising the beef in a Burgundy wine, which holds up to the forceful flavor of bacon."
  - "Mushrooms, carrots and pearl onions are sautéed before being stirred into the pot to cook down with the beef."
  - "tie together the parsley stems, thyme, bay leaves and celery" "heat the butter over medium-high heat. Add the mushrooms, onions and carrots"
- **[LL-rat]** Ratatouille, Jeanine Donofrio and Phoebe Moore, Love and Lemons. https://www.loveandlemons.com/ratatouille-recipe/
  - Eggplant, olive oil, zucchini, onion, bell pepper, garlic, tomatoes, red pepper flakes, white wine vinegar, thyme, basil (paraphrase).
  - "Ratatouille is a traditional French vegetable stew from Provence."
  - "Sauté the eggplant, zucchini, and peppers separately. These vegetables all have different cook times."
  - "Onion and garlic – They create the stew's savory base." "Fresh herbs – Basil and thyme add fresh, aromatic flavor to this recipe."
  - "Avoid green bell peppers—they won't add enough sweetness to the ratatouille."
- **[JBF-rat]** Ratatouille, James Beard Foundation. https://www.jamesbeard.org/recipes/ratatouille
  - "Ratatouille is a specialty of France's Provence region, especially around the city of Nice."
  - "very gently sauté the garlic; do not let it brown." "Add the peppers, eggplant, and zucchini." "Cook for about 10 minutes over very brisk heat, stirring almost constantly, then add the tomatoes."
- **[RTE-rat]** Ratatouille, Nagi Maehashi, RecipeTin Eats. https://www.recipetineats.com/ratatouille/
  - "With a tomato-based sauce and lightly flavoured with a hint of fresh herbs (thyme and basil, in this case), it's a dish that celebrates great produce."
  - "Thyme is for the braising, and basil for a fresh finish."
- From round 8 (`docs/research/round-8-supermarket.md`), read then: **[PE-squash]** lists nutmeg among the seasonings for butternut squash soup, and **[BK-sweetpotato]** has nutmeg and cinnamon in sweet potato casserole.
