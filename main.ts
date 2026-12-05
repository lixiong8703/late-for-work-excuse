/**
 * One Line Only: The Late-for-Work Excuse Contest — entry generator
 *
 * Scenario (REQ.md): one line of text, the funniest excuse for being late
 * to work. Judged pairwise by the kit's brief, criteria in strict order:
 * (1) on subject as a late-for-work excuse, (2) a real laugh via twist /
 * absurd escalation / unexpected comparison — not a pun on "late",
 * (3) sayable at the office door with one concrete detail, (4) a tight
 * single line payable in one breath, (5) fresh — no traffic jam, alarm
 * clock / oversleeping, flat tyre or dead battery material.
 * All char/word/byte counts below were measured by script, not eyeballed.
 *
 * Candidate pool (18 candidates):
 * C01 [116 chars, 23 words, 118 bytes] Sorry I'm late — my smart lock didn't recognise me, so I spent ten minutes convincing my own front door I live here.
 * C02 [106 chars, 22 words, 108 bytes] Sorry I'm late — my toddler put my car keys in the fridge, next to the milk I'd been hunting since Monday.
 * C03 [106 chars, 23 words, 108 bytes] Sorry I'm late — my dog hid one shoe so well that even the dog looked surprised when I found it under him.
 * C04 [106 chars, 22 words, 108 bytes] Sorry I'm late — my lift stopped at every floor, and at each one a neighbour just waved and didn't get in.
 * C05 [115 chars, 25 words, 117 bytes] Sorry I'm late — my houseplant fell over in the night and I had to stage a rescue before it took the shelf with it.
 * C06 [113 chars, 22 words, 115 bytes] Sorry I'm late — I got dressed in the dark during a blackout and arrived at the gate wearing two different shoes.
 * C07 [110 chars, 25 words, 112 bytes] Sorry I'm late — my cat sat on my laptop at 6 a.m. and joined a meeting I wasn't supposed to be in until nine.
 * C08 [118 chars, 22 words, 120 bytes] Sorry I'm late — the bakery downstairs gave me someone else's order, and I only noticed at the bus stop, holding cake.
 * C09 [110 chars, 22 words, 112 bytes] Sorry I'm late — my umbrella turned inside out, took my badge with it, and security made me argue I work here.
 * C10 [ 94 chars, 18 words,  96 bytes] Sorry I'm late — my son's school called to say he'd brought my house keys in as show-and-tell.
 * C11 [107 chars, 19 words, 109 bytes] Sorry I'm late — I locked myself out holding the rubbish, in slippers, with my phone still charging inside.
 * C12 [113 chars, 21 words, 115 bytes] Sorry I'm late — my neighbour's goat got into our stairwell again, and nobody was leaving until it chose a floor.
 * C13 [119 chars, 22 words, 121 bytes] Sorry I'm late — my rice cooker beeped 'done' for twenty minutes and I refused to leave a machine that smug unanswered.
 * C14 [104 chars, 19 words, 106 bytes] Sorry I'm late — my mother video-called to inspect my breakfast, and you don't hang up on an inspection.
 * C15 [115 chars, 25 words, 117 bytes] Sorry I'm late — my shoes were fine, my keys were fine, but my trousers were in the wash and the wash was not done.
 * C16 [121 chars, 22 words, 123 bytes] Sorry I'm late — a street vendor sold me breakfast, then insisted on walking me here because I 'looked lost since birth'.
 * C17 [ 97 chars, 18 words,  99 bytes] Sorry I'm late — my alarm app updated overnight and decided silence was the new sound of urgency.
 * C18 [126 chars, 23 words, 128 bytes] Sorry I'm late — my toddler hid in my wardrobe, and I couldn't leave until I'd lost the world's longest game of hide-and-seek.
 *
 * Elimination tournament, criteria applied in REQ order 1 -> 5:
 * Gate (H1/H2, 1–120 chars, single line, non-blank; the gate() function
 *   below is the executed definition):
 *   C16 (121 chars) and C18 (126 chars) eliminated — over the 120-char
 *   cap, however good the vendor / hide-and-seek material is.
 * Round of 16 (survivors C01–C15, C17):
 *   C01 beats C17 (crit 5) — C17 is built on the alarm routine the brief
 *     names as stale; C01's smart lock is fresh technology-as-bouncer.
 *   C02 beats C05 (crit 2) — C05's plant rescue is whimsical but soft;
 *     C02's keys-in-the-fridge pays off twice (the milk since Monday).
 *   C10 beats C03 (crit 4) — C03 needs its second clause to land; C10's
 *     show-and-tell theft is complete in one short breath.
 *   C12 beats C04 (crit 2) — C04's waving neighbours amuse; C12's goat
 *     "choosing a floor" is the bigger absurd escalation.
 *   C07 beats C06 (crit 2) — C06's two shoes are a sight gag with no
 *     turn; C07's cat joining the 9 a.m. meeting early is a real twist.
 *   C11 beats C08 (crit 3) — C08's cake is a prop, not a delay; C11's
 *     slippers-and-rubbish lockout is exactly an office-door confession.
 *   C14 beats C09 (crit 2) — C09 argues with security, a familiar beat;
 *     C14's "you don't hang up on an inspection" reframes a call as law.
 *   C13 beats C15 (crit 2) — C15's wash cycle is mundane misfortune;
 *     C13 argues with a smug appliance, the stranger and funnier fight.
 * Quarter-finals:
 *   C01 beats C13 (crit 3) — both personify household tech, but C01 is
 *     said to a manager while pleading with a door is the scene itself;
 *     C13's twenty-minute standoff reads as chosen, not suffered.
 *   C02 beats C12 (crit 3) — the goat is funnier in the abstract, but
 *     "again" asks the manager to share a history; C02's fridge detail
 *     is instantly pictured by anyone who has lost keys.
 *   C10 beats C07 (crit 4) — C07 spends words on the 6 a.m./nine setup;
 *     C10 lands in 94 chars with nothing spare.
 *   C11 beats C14 (crit 2) — C14 is charming; C11 stacks three concrete
 *     humiliations (rubbish, slippers, phone inside) into one escalation.
 * Semi-finals:
 *   C01 beats C10 (crit 2) — C10 is tight and sweet, but the laugh is a
 *     smile; C01's ten minutes negotiating with his own front door is
 *     an absurd escalation with a number on it.
 *   C02 beats C11 (crit 2) — C11 lists mishaps; C02 has a twist: the
 *     keys were beside the other thing he'd been hunting since Monday,
 *     so one discovery solves two mysteries, backwards.
 * Final:
 *   C01 beats C02 (crit 2, then crit 3) — C02's double payoff is neat,
 *     but C01's premise is the stranger scene: a man locked out by his
 *     own face, arguing his tenancy to a door. It is the line a manager
 *     repeats at lunch, it says perfectly naturally at the office door,
 *     and its one concrete detail (ten minutes) sells the whole delay.
 *
 * Champion:   C01 — Sorry I'm late — my smart lock didn't recognise me, so I spent ten minutes convincing my own front door I live here.
 * Runner-up:  C02 — Sorry I'm late — my toddler put my car keys in the fridge, next to the milk I'd been hunting since Monday.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my smart lock didn't recognise me, so I spent ten minutes convincing my own front door I live here.";

// Gate guards for the champion line (C01): these machine-enforce the
// kit's sealed gate (UTF-8 text, 1–120 chars, not only whitespace) plus
// the single-line form the contest name demands, and — beyond the sealed
// gate — judge criterion 1 (a lateness anchor, so the line stays an
// excuse for being late) and criterion 5 (none of the brief's named
// stale material), so a future rewrite cannot silently break validity,
// drift off subject, or fall back on a cliché.
// (R2 revision: the first version of gate() checked form only; the
// anchor and cliché guards were added after a self-review pass against
// REQ criteria 1 and 5.)
const LATENESS_ANCHORS = ["late", "delayed", "held up"] as const;
const STALE_MATERIAL = [
  "traffic",
  "alarm",
  "overslept",
  "flat tyre",
  "flat tire",
  "dead battery",
] as const;

function gate(entry: string): void {
  const lower = entry.toLowerCase();
  const chars = [...entry].length;
  if (!LATENESS_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      `gate fail: entry missing lateness anchor (need one of: ${LATENESS_ANCHORS.join(", ")})`,
    );
  }
  if (STALE_MATERIAL.some((phrase) => lower.includes(phrase))) {
    throw new Error("gate fail: entry uses stale material named in the brief");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (chars < 1 || chars > 120) {
    throw new Error(`gate fail: char count ${chars} outside 1-120`);
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
