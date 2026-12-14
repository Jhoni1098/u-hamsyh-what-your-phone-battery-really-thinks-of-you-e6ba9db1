// What Your Phone Battery Really Thinks of You
// Rules: one line, 25 words or fewer, gate 1-200 UTF-8 chars.
// Voice: a battery at 3% delivering a brutally honest verdict.
// Judged on funniness, then everyday relatability, then economy.
//
// Candidates considered:
// 1. "3% left, and you still opened the camera to check if you look tired. You do. We both do."
//    Reasoning: mirror-camera habit is specific; the short tail lands, but setup is a touch long.
// 2. "You ignored 20%, 10%, and common sense to watch one more video about saving battery."
//    Reasoning: neat irony, but "one more video" is a fairly stock low-battery complaint.
// 3. "I'm at 3% because you used me as a flashlight to find the charger you were sitting on."
//    Reasoning: one visual, recognisable moment; punchline is the final three words. Strongest.
// 4. "Three percent: enough to call for help, but you'll spend it refreshing a delivery map that's already outside."
//    Reasoning: delivery-map refreshing is true to life, but the line sprawls past its joke.
// 5. "You charged me all night, then spent me by lunch filming your cat ignoring you."
//    Reasoning: cat indifference is relatable; the battery's verdict on the owner stays implicit.
// 6. "At 3%, I'm not dying; I'm quitting after watching you type 'lol' with a straight face for six hours."
//    Reasoning: deadpan witness voice is good, but two jokes compete in one line.
// 7. "I'm at 3% and you just turned brightness up to read a text that said 'k'."
//    Reasoning: very economical and specific; close second, slightly less visual than candidate 3.
// 8. "3% and you're googling 'why am I tired' instead of sleeping. One of us has an excuse."
//    Reasoning: sharp closer, but the search detail feels a little constructed.
//
// Chosen: candidate 3, tightened after the first run — "used me as a
// flashlight" became "used my flashlight" (one word fewer, more natural
// in the battery's own voice, and economy is a judging criterion).
// No verdict tail was added: ending on "sitting on" keeps the reveal
// as the last thing read, which is where the laugh is.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "I'm at 3% because you used my flashlight to find the charger you were sitting on.";

function validate(text: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 200) throw new Error(`char count ${chars} outside 1-200`);
  if (words > 25) throw new Error(`word count ${words} exceeds 25`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (!text.trim()) throw new Error("entry is only whitespace");
  console.log(`validate: ${chars} chars, ${words} words, one line: OK`);
}

validate(entry);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== entry) throw new Error("read-back does not match entry");
console.log(`wrote ${outputPath}: ${readBack}`);
console.log(`read-back verified: ${[...readBack].length} chars`);
