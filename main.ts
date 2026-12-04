import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `GOLDEN 3-EGG OMELETTE (serves 1)

You need: 3 large eggs, 1 tbsp cold milk, 15 g butter, 30 g Gruyere, 1 tbsp chives, 1/4 tsp salt, pinch of pepper. Pan: 20 cm non-stick.

1. Whisk eggs, milk, salt, pepper 20 seconds until frothy.
2. Melt butter over medium heat 1 minute until foaming and nutty, not brown.
3. Pour in eggs, stir gently 20 seconds, scraping edges to centre, until soft curds form.
4. Scatter cheese and chives on one half; cook 30 seconds on medium-low until set but glossy.
5. Fold the empty half over, slide onto a warm plate. Serve at once.

Variations: (1) Mushroom & thyme: saute 60 g mushrooms in the butter 2 min, add 1 tsp thyme. (2) Smoked salmon & dill: fold in 40 g salmon and 1 tsp dill.

Tips - fluffy, golden, never rubbery: (1) Pull it off while the top shines; it finishes on the plate. (2) Medium heat only - high heat toughens eggs. (3) Don't over-beat: milk steams eggs fluffy, over-mixing knocks air out.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
