import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Crispy Fridge-Raid Fritters
// (u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6).
// One complete 10-minute, high-protein breakfast from a basic fridge:
// 2 eggs, oats, cheese, yogurt, frozen peas, one pan, ~29g protein.
// Gate: entry.txt must be 1-1000 characters (RULES.txt, competition.yaml).
// Chosen by pairwise judgment against the judge brief (JUDGMENT.md):
// the only non-scramble candidate with a specific texture + flavour
// identity (crisp edges, soft inside, cool garlicky yogurt dip), exact
// amounts, honest ~29g protein, one pan, 10 minutes honest.
const ENTRY = `Crispy Fridge-Raid Fritters — 10 minutes, one pan, ~29g protein

You need: 2 eggs, 40g rolled oats, 30g grated cheese, 100g plain yogurt, 1 garlic clove, a handful of frozen peas, 1 tsp oil, salt, pepper, paprika.

1. Beat the eggs, stir in the oats, cheese, peas, salt, pepper and a pinch of paprika. Rest 1 minute so the oats soften.
2. Heat the oil in a pan over medium-high heat. Spoon in 2 fat fritters and press flat.
3. Fry 3 minutes a side until crisp at the edges, golden outside, soft inside.
4. While they fry, stir the yogurt with crushed garlic and a pinch of salt.
5. Serve hot with the cool garlicky yogurt for dunking. Eat straight from the pan if you are late for class.
`;

const length = [...ENTRY].length;
if (length < 1 || length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-1000 gate`);
}
// Brief-alignment self-check (criterion 4: the recipe must be cookable from
// its own text): the protein figure and the five numbered steps in order
// must survive any future edit of ENTRY, or the program fails loudly here
// instead of submitting a recipe a student cannot cook from.
if (!ENTRY.includes("~29g protein")) {
  throw new Error("entry must state the honest rough protein figure (~29g)");
}
for (let step = 1; step <= 5; step++) {
  if (!ENTRY.includes(`${step}. `)) {
    throw new Error(`entry is missing numbered step ${step}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
