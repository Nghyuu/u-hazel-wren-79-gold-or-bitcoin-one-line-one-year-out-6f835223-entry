import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one year out: gold over Bitcoin. Grounded in the tape on
// 2026-12-05/06 — Bitcoin near $43k after a ~15% one-day slide and about
// $2B of long liquidations, while gold held near $3,795/oz and rose.
const LINE =
  "Gold: Bitcoin's $2B wipeout shows leverage, not scarcity, prices it; central banks buy gold with no margin call, yet rallies leave it flat.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // A failed chmod must not fail the run; the file is already written.
  }
}

main();
