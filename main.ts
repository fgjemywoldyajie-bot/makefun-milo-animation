// Scene-Locked: The Milo Animation Formula — make.fun entry.
// Writes the studio formula to /output/entry.txt (1-1000 chars, UTF-8).
// Judged on: prompt formula scene by scene, character lock, sound lock,
// concrete workflow/toolchain/settings, visual quality.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "MILO — SCENE-LOCKED ANIMATION FORMULA",
  "LOCK (repeat verbatim every scene): Milo, orange tabby, green eyes, red knitted scarf, brass rain-lantern on a stick; same proportions, palette, scarf knot.",
  "TEMPLATE: [LOCK]+[SCENE]+[ACTION]+[CAM: 35mm eye-level slow dolly-in]+[LIGHT: warm lantern glow vs cool blue rain]+[STYLE: soft 3D, grain, 24fps, 16:9, seed 7].",
  "SOUND: steady rain + lantern hum 220Hz + soft piano motif, same mix; no dialogue, one soft mew.",
  "TOOLS: image model keyframes; video model motion 0.35, 8s/scene; editor grade teal shadows/amber highlights; seed 7 locked everywhere.",
  "FLOW: storyboard 5 scenes; lock character sheet; keyframes; image-to-video; grade; QC every frame vs sheet.",
  "SCENES: 1 rainy street, Milo finds lantern; 2 glow lights, rain slows; 3 shelters a wet bird; 4 glow spreads down street; 5 dawn, lantern out, Milo sleeps in warm light.",
].join("\n");

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
// Gate guard: the sealed scorer only accepts 1-1000 chars of non-blank text.
if (FORMULA.length < 1 || FORMULA.length > 1000 || !/\S/.test(FORMULA)) {
  throw new Error(`formula length ${FORMULA.length} is outside the 1-1000 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`wrote entry.txt (${FORMULA.length} chars)`);
