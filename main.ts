import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One formula, one filled example that mirrors it slot for slot:
// name, trigger, priced leak, peer, percentage cut, days, 1-page ask.
const entry = [
  "Formula: [Name]—[trigger] means [priced leak]; [peer] cut it [X%] in [days]. Want the 1-page fix?",
  "Example: Maya—14 new SDRs means $220k/yr ramp leak; Hartley cut it 31% in 30 days. Want the 1-page fix?",
].join("\n");

const words = entry.split(/\s+/).filter(Boolean).length;
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}
if (words >= 40) {
  throw new Error(`entry must be under 40 words, got ${words}`);
}
if (!entry.includes("[") || !entry.includes("Example:")) {
  throw new Error("entry must carry a fill-in formula and a filled example");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} chars, ${words} words)`);
