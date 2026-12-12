// Donut Duel: Recipes Go Head to Head
// make.fun bounty entry — writes the recipe to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), the judged artifact.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Hong Kong milk-tea donuts: the tea goes in the dough, not just the glaze,
// so every bite tastes like cha chaan teng milk tea, finished with a
// salted condensed-milk glaze that sets glossy instead of soaking in.
const recipe = [
  'Hong Kong Milk-Tea Donuts (makes 12)',
  'Dough: 500g bread flour, 7g instant yeast, 50g sugar, 8g salt, 2 eggs (100g), 60g soft butter; 1L frying oil.',
  'Milk tea: steep 4 black tea bags in 220ml milk at 80°C for 10 min; squeeze, keep 180ml, cool to 35°C.',
  '1. Mix flour, yeast, sugar, salt; add milk tea and eggs, stir shaggy, rest 10 min.',
  '2. Knead 8 min; add butter in 3 pieces, knead 5 min more until smooth, elastic, slightly tacky.',
  '3. Cover; proof 60-75 min at 24-26°C, until doubled.',
  '4. Roll 1.5cm thick on floured counter; cut 8cm rounds, 3cm holes, on parchment squares.',
  '5. Cover; proof 30-40 min until puffy—a dent springs back slowly.',
  '6. Fry in 175°C oil, 3 at a time, 60-75 sec/side, deep golden; keep oil at 175°C between batches. Drain on a rack 2 min; re-roll scraps once.',
  'Glaze: whisk 200g icing sugar, 45ml evaporated milk, 20g condensed milk, 1g salt, 2ml vanilla, thick but pourable.',
  '7. Dip warm tops, drip 5 sec, set glaze-up 10 min. Pillowy, tea-scented, sweet-salty; serve warm.',
].join('\n');

console.log(recipe);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
