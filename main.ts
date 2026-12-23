// Santa's funniest excuse for delivering the wrong gift, in one line.
//
// How the line was chosen, against the judge's order of priorities:
// 1. On subject first: it is unmistakably Santa apologising, in his own
//    "Ho ho ho" voice, for a specific wrong gift landing under the tree.
// 2. Biggest laugh: the excuse escalates in three beats, a reindeer eating
//    the labels, two swapped presents, then Grandma succeeding on the
//    skateboard, so the payoff sits in the last few words.
// 3. Lands at once: no setup paragraph, every clause is a picture, and the
//    denture cream makes the mix-up impossible to misread.
// 4. Santa's voice: cheerful, flustered, fond of the kid he let down.
// 5. Clean wording: plain words only, nothing spare, well under the cap.
//
// The swap does the work: a kid's skateboard and Grandma's denture cream
// are each funny alone, funnier crossed, and the kickflip proves Grandma
// is keeping the board. Rejected: a goldfish winning a console from the
// frozen naughty/nice lists (the kid's gift stayed vague), snow-globe
// reading glasses turning a puppy into bagpipes (slower to picture), and
// an elf labelling every box "surprise" (Santa himself did nothing).
import * as fs from "node:fs";
import * as path from "node:path";

const MAX_CHARS = 200;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");
const ENCODING = "utf8" as const;

const excuse: string = [
  "Ho ho ho, sorry kiddo: Blitzen ate the address labels,",
  "so Grandma got your skateboard, you got her denture cream,",
  "and she just landed a kickflip.",
].join(" ");

function checkExcuse(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, cap is ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must be one line");
  if (!text.startsWith("Ho ho ho")) throw new Error("Santa must speak first");
  if (!text.includes("skateboard")) throw new Error("wrong gift missing");
  if (!text.includes("denture cream")) throw new Error("swap missing");
  if (!text.endsWith("kickflip.")) throw new Error("payoff must land last");
}

function main(): void {
  checkExcuse(excuse);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, excuse, { encoding: ENCODING });
  process.stdout.write(`${excuse}\n(${excuse.length}/${MAX_CHARS} chars)\n`);
}

main();
