// Writes the one-sentence meeting excuse to entry.txt in the output directory.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'Sorry, my calendar reminded me so aggressively that I assumed it was spam and reported the meeting.';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}
const words = LINE.split(/\s+/).length;
if (words > 20 || LINE.length > 150) throw new Error(`excuse too long: ${words} words, ${LINE.length} chars`);
const target = join(out, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
chmodSync(target, 0o644);
console.log(`excuse written (${LINE.split(/\s+/).length} words, ${LINE.length} chars)`);
