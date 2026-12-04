import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE = `THE ONE-PAN GOLDEN OMELETTE (10 min, serves 1)
3 eggs, 1 tbsp butter, 2 tbsp milk, pinch of salt, 30g grated cheddar, 2 mushrooms sliced, 1 spring onion chopped.
1. Beat eggs with milk and salt until just mixed, 30 seconds.
2. Melt butter in a non-stick pan over medium heat until foaming.
3. Pour in eggs, stir gently with a spatula for 20 seconds, then let set 40 seconds.
4. Scatter cheese, mushrooms and spring onion over one half, fold, slide onto a plate.
Variations: swap cheddar for feta and add spinach; or go spicy with chili flakes and chorizo.
Tips: never overbeat the eggs; pull the pan off the heat while the top is still glossy; rest 30 seconds before cutting.`;

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "output");
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
