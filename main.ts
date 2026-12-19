// Pantry courtroom, exhibit A: one crumb, zero remorse.
// Revision: fresh rewrite with self-checking guards before serving.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const crumbConfession: string =
  "I ate the last cookie in self-defense: it sat there all day silently judging us, and I cracked before it did.";
const verdictCeiling = 120;
const requiredBeats: readonly string[] = ["last cookie", "self-defense", "judging"];

function auditConfession(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("confession must stay on a single line");
  }
  if (line.length > verdictCeiling) {
    throw new Error(`confession runs ${line.length} chars, ceiling is ${verdictCeiling}`);
  }
  if (/https?:\/\/|www\./i.test(line)) {
    throw new Error("confession may not carry links");
  }
  for (const beat of requiredBeats) {
    if (!line.includes(beat)) {
      throw new Error(`confession is missing the named beat: ${beat}`);
    }
  }
}

auditConfession(crumbConfession);

const servingTray = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(servingTray, { recursive: true });
writeFileSync(join(servingTray, "entry.txt"), crumbConfession + "\n", "utf8");
console.log(crumbConfession);
