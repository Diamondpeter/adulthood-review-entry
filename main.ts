// Adulthood, Reviewed in One Sentence
// make.fun bounty: u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// One sentence, in the voice of a product review of being an adult:
// witty, painfully honest, true for almost everyone.
// Gate (kit RULES.txt): /output/entry.txt, UTF-8, 1-160 characters.
// Judge brief: at most 25 words, single line, no links or line breaks.
// Judged pairwise on, in order: (1) a real one-sentence product review,
// funny and painfully honest, not a slogan/rant/motivational quote;
// (2) a real joke from a recognizable adult truth; (3) a specific adult
// experience named precisely enough to wince at; (4) store-review voice
// with buyer-complaint energy; (5) as few words as possible, quotable.

import { mkdirSync, writeFileSync } from "node:fs";

// Twelve candidate reviews, drafted against the judge's brief in order.
// None reheats a line from an earlier one-liner entry.
const CANDIDATES: string[] = [
  // Rent / dinner / laundry loop: specific, but "forever" pads it.
  "One star: I pay rent, cook dinner, and do laundry, then wake up tomorrow and do all three again forever.",
  // Paying to clean a house nobody visits: true, but the joke lands soft.
  "Two stars: adulthood is just paying to live in a house you clean for people who never visit.",
  // Free-trial subscription metaphor: clever, but a worn meme shape.
  "One star: nobody told me the free trial of childhood ended and the subscription renews every month.",
  // Bought freedom, got bills/back pain/alarm: strong list, slightly padded.
  "Would not recommend: I bought adulthood for the freedom and it came with bills, back pain, and a 6 a.m. alarm.",
  // Earn money, hand it straight to landlord/supermarket/dentist: specific and funny.
  "One star: I finally earn my own money and immediately give it all to the landlord, the supermarket, and the dentist.",
  // 2 a.m. symptom search while doing laundry: very specific, very true.
  "Two stars: being an adult means Googling 'is this normal' about your own body at 2 a.m. while doing laundry.",
  // Freedom promised, calendar of dreaded self-made appointments: specific, sharp.
  "One star: adulthood promised freedom, delivered a calendar full of appointments I made myself and now dread.",
  // Sunday-evening mourning: names the brief's own example, but a touch flat.
  "Would not recommend: every Sunday evening I mourn a weekend I spent doing chores I put off all week.",
  // WINNER: childhood wish to stay up late vs adult reality of rent and
  // being exhausted by nine. Sharpest joke, most universal truth, tightest
  // wording; "One star:" keeps the store-review voice front and centre.
  "One star: I waited my whole childhood to stay up late, and now I pay rent to be exhausted by nine.",
  // Laundry never ends, fridge always empty: true, but reads like a list.
  "Two stars: the laundry never ends, the fridge is always empty, and somehow I am the one in charge of both.",
  // Paying full price for quiet evenings and clean sheets: drifts diary-ward.
  "One star: adulthood is paying full price for a life where the highlight is a quiet evening and clean sheets.",
  // Independence = leaky tap, tax form, clicking back: funny list, third beat weakest.
  "Would not recommend: I asked for independence and got a leaky tap, a tax form, and a back that clicks.",
];

// Pairwise pick: the winner beats the landlord/supermarket/dentist line on
// joke sharpness (a wish turned against itself beats a list), beats the
// Sunday-evening line on punch (no over-explaining), and beats the
// free-trial line on freshness. It is the truest and funniest of the twelve.
const CHOSEN_INDEX = 8;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`gate: entry is ${text.length} characters, must be 1-160`);
  }
  const words = wordCount(text);
  if (words > 25) {
    throw new Error(`gate: entry is ${words} words, must be at most 25`);
  }
  if (/\n|\r/.test(text)) {
    throw new Error("gate: entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("gate: entry must not contain a link");
  }
  if (text.trim() !== text) {
    throw new Error("gate: entry must not start or end with whitespace");
  }
}

function main(): void {
  const entry = CANDIDATES[CHOSEN_INDEX];
  validate(entry);
  // The grader runs this program in a sandbox and reads /output/entry.txt.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  console.log(`entry (${entry.length}/160 chars, ${wordCount(entry)}/25 words):`);
  console.log(entry);
}

main();
