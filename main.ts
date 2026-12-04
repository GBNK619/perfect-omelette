import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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

// Read-back validation: the written file must equal the recipe exactly
// and stay inside the 1-1000 character gate.
const written = readFileSync(outPath, "utf8");
if (written !== RECIPE) {
  throw new Error("Read-back mismatch: entry.txt does not equal the recipe");
}
if (written.length < 1 || written.length > 1000) {
  throw new Error(`Read-back length out of gate: ${written.length} characters`);
}
console.log(`Validated ${written.length} characters in ${outPath}`);
