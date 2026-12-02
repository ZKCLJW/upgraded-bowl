// One Pack, One Seriously Upgraded Bowl — entry program.
// Writes one complete upgraded instant-noodle recipe to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `ONE PACK, SERIOUSLY UPGRADED
Boost: packet seasoning + 1 tsp miso, 1 tsp soy, 1/2 tsp sesame oil, 1/4 tsp sugar, pinch of chilli flakes, in 550ml water. Protein: 80g sliced chicken thigh. Veg: 60g pak choi, 40g sweetcorn, 2 spring onions. Egg: 1. Toppings: 1 tsp chilli oil, 1 tsp lime juice, 1/2 sheet nori, torn, 1 tsp sesame seeds.
Cook: 1) Simmer chicken in the broth 4 min, medium-high; lift out. 2) Noodles in the same broth over medium-high 2 min 30 sec; pak choi and corn for the last 1 min. 3) Egg separately: boil 6 min 30 sec, ice 1 min, peel, halve. 4) Off the heat stir in the miso mix (never boil it), bowl up, top with chicken, egg, spring onion, nori, seeds, chilli oil.
Variations: A) Kimchi-tuna: swap chicken for 80g tuna + 50g kimchi. B) Satay: whisk 1 Tbsp peanut butter + 1 tsp lime juice into the broth.
Tips: 1) Undercook noodles 30 sec; they finish in the broth, springy not soggy. 2) Warm the bowl so it stays rich and hot. 3) Add acid last to keep flavours bright.`;

const points = [...TEXT].length;
if (points < 1 || points > 1000) {
  throw new Error(`entry.txt must be 1..1000 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
