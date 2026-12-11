// One Sentence to Grow AgentQuest — entry program v5 (program/v1, Node 22).
// Writes one sentence to /output/entry.txt. One idea, carried through:
// every daily check-in mints a brighter stage of the badge on your
// profile, so friends see it climbing and start their own climb, and one
// missed day drops it a stage, pulling you back tomorrow to win it back.
// One badge that evolves, not a row of dated badges and not a chain of
// conditions. The mechanism does both jobs the judge weighs in a single
// step, with no wait on anyone else:
//   - mints: each check-in mints the badge's next stage (a new, brighter
//     badge state), so the mint is automatic and immediate, every day;
//   - check-ins: the climb is visible to friends (social proof that starts
//     their own climb) and the drop is visible too (loss aversion that
//     pulls the holder back the next day to win the stage back).
// Why it beats the earlier versions head-to-head:
//   - vs v1 (daily dated mint, R1 62.17%): v1's badge row is passive — a
//     date on a profile waiting for a visit. v5's badge climbs and falls,
//     so the same daily mint carries escalation (a stage to reach) and a
//     visible loss (a stage to lose), and it is 18 bytes shorter.
//   - vs v4 (Streak Seed, R2 48.1%): v4's chain has four steps and two of
//     them depend on a friend's future behaviour (join, then finish 7
//     days) before any badge mints. v5's chain is one step, unconditional,
//     and pays off today: check in and it brightens, miss and it drops.
//   - vs the field's streak/milestone/squad cluster (~48% in R2, scores
//     within 0.1% of each other): those are threshold or invite variants
//     of the same idea. v5 is a different mechanism — one evolving badge —
//     not another threshold to reach or friend to recruit.
// Uses only the check-ins, badges and profiles AgentQuest already has.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Make every daily check-in mint a brighter stage of your profile badge, so friends see it climbing and start their own climb, and one missed day drops it a stage, pulling you back tomorrow to win it back.";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1-240
// characters, not only white space, and exactly one sentence. Fail loudly
// instead of writing an entry the gate would refuse.
const text = SENTENCE + "\n";
if (text.trim().length === 0 || text.length > 240) {
  throw new Error(`entry.txt would fail the gate: ${text.length} characters`);
}
// One sentence only: a second terminal period means a second sentence,
// which the competition does not accept. "!" and "?" also split a sentence
// under the sealed scorer, so either one anywhere in the text means the
// entry is not one sentence either — reject both, not just extra periods.
if ((SENTENCE.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry.txt would fail the gate: not exactly one sentence");
}
if (SENTENCE.includes("!") || SENTENCE.includes("?")) {
  throw new Error("entry.txt would fail the gate: not exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
