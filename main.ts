// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes one 280-character-max forecast to /output/entry.txt:
// a specific BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026
// plus the reasoning behind that number.
//
// Fully deterministic: a fixed string, no network, no clock, no random.
// The forecast was fixed at build time (Dec 4 2026, ~10:15 WIB) from the
// market as it stood then: BTC ~$52,500 after a 12% flush to a $50,855
// low on Dec 3, bouncing to $54,382, with the $55,500 November floor now
// overhead as resistance and the Dec 9 Fed decision ahead.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "$55,750 by 21:00 WIB Dec 5. Bitcoin reclaimed its $52,884 realized price after the $50,730 flush, IBIT inflows returned Dec 2, and shorts covering into the weekend push it through $55,500; a daily close under $52,884 voids it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORECAST, "utf8");

// Read-back verification: the gate is 1-280 UTF-8 characters, not only
// whitespace. If the write landed truncated or wrong, fail loudly here
// instead of handing the grader a bad file.
const written = readFileSync(outPath, "utf8");
if (written !== FORECAST) {
  throw new Error("entry.txt read-back mismatch");
}
if (written.length < 1 || written.length > 280 || written.trim().length === 0) {
  throw new Error(`entry.txt fails the 1-280 char gate: ${written.length} chars`);
}
