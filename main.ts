// The Coco Mademoiselle Copycat Perfume Recipe Contest — make.fun entry.
// Writes one original inspired-by DIY perfume recipe to /output/entry.txt
// (gate: UTF-8 text, 1-800 characters). The blend is built only from the
// fragrance's public notes; it is not the commercial formula.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `MADEMOISELLE AT HOME — inspired-by, not Chanel's formula. You need: 30 ml glass spray bottle, perfumer's alcohol or 190-proof vodka, droppers.
BASE first (lasts longest): 6 drops patchouli, 4 vetiver, 6 vanilla, 8 white-musk fragrance oil.
HEART next: 8 jasmine, 8 rose, 4 lychee fragrance oil.
TOP last (brightest, fades first): 10 bergamot, 8 sweet orange.
1) Base into bottle, swirl 10 sec. 2) Heart in, swirl. 3) Top in, fill to 30 ml with alcohol (~15% scent, eau de parfum strength), shake 20 sec. 4) Rest 24 h in a dark drawer, shake again — wear now, rounder in 3 days.
Twist: keep 5 ml roll-on, dab under the spray; the dab holds the patchouli-musk base hours after the citrus lifts.
Safety: patch-test inner elbow 24 h; skip broken skin; keep from eyes, flame, children.`;

// Gate self-check: the sealed scorer requires UTF-8 text of 1-800
// characters, not only white space. Fail loudly here rather than ship
// an invalid entry if the recipe is ever edited past the limit.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 800) {
    throw new Error(`gate: recipe is ${chars} chars, must be 1-800`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: recipe must not be only white space");
  }
}

assertGate(RECIPE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${[...RECIPE].length} chars)`);
