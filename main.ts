// Last Cookie Excuse: one funny line, at most 120 characters, written
// to /output/entry.txt. The excuse comes first (self-defense), the
// judging cookie sets it up, and the crack lands the punchline.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string = "I ate the last cookie in self-defense: it sat there all day silently judging us, and I cracked before it did.";
const cap = 120;
if (entry.includes('\n')) throw new Error('Entry must be one line.');
if (!entry.includes('last cookie')) throw new Error('Entry never mentions the last cookie.');
if (/https?:|www\./.test(entry)) throw new Error('Entry must carry no links.');
if (entry.length > cap) throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
