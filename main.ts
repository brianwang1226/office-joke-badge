import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-200 chars, not only whitespace.
// One line, one joke about office life.
// Winner-study rounds 3-4 checklist applied. Premise: my badge photo got
// promoted twice and I did not. 0 hits in used-premises.md (no badge /
// photo-promotion premise) and 0 hits for badge/photo/promoted on this
// competition's 50 visible board titles. Avoided (already on this board):
// reply-all (1 title), commute (2 titles), printer (1 title), standup /
// quick-sync / meeting (several titles), "per my last email" (1 title),
// open-plan coworker playlist (1 title, different mechanism — desk
// neighbour, not a badge). Shells copied: (1) Angry Judge #1 — one named
// thing + escalation + short kicker ("I'm updating my CV"); (2) Roast #1 —
// one dense line, one specific failure + one fresh image; (3) Big Laugh
// quote-enders — end on the twist, never explain it. Concrete object: the
// badge photo. Countable absurdity: 2019, promoted twice. Two beats: the
// photo is waved through as if it were the employee / the photo got the
// promotions. Kicker: "I have not." (3 words), ends on the twist, never
// explains. Length target 50-65% of the 200 gate.
// (Second pass: wording confirmed — "waves the photo through" makes the
// photo the employee in five words; the elevator-small-talk version is not
// reused.)
const MAX_CHARS = 200;

const ENTRY =
  "My badge photo is from 2019. Security waves the photo through. The photo has been promoted twice. I have not.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
