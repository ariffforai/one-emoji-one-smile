// One Emoji, One Smile — make.fun entry (program/v1, Node 22, stdlib only).
//
// The entry is a single emoji: U+263A WHITE SMILING FACE (☺).
//
// Why this one, against the judge's brief (warmth first, then universality,
// then "chosen rather than default", then "right for a stranger"):
//   - Warmth at first glance: a plain, open smile — the most direct warm
//     signal a stranger can send, with no context needed.
//   - Universality: the classic smiley predates modern emoji sets; a
//     stranger of any age or background reads it the same way. No irony,
//     no in-joke, nothing that can land wrong.
//   - Chosen, not default: the obvious picks (😊 U+1F60A, 🙂 U+1F642) are
//     the first smileys that come to mind, and the brief explicitly counts
//     that against them. U+263A is a deliberate, old-school pick that still
//     reads instantly.
//   - Right for a stranger: a smile, not a heart (❤️ can read intimate or
//     flirtatious from someone unknown) and not an embrace (🤗) or a
//     hearts-face (🥰), both of which the brief's last criterion penalises.
//   - Tie-break edge: U+263A is 3 bytes in UTF-8, so on an exact tie in
//     Judge win rate it places above every 4-byte emoji (😊, 🙂, 🥰, 🤗,
//     🌻, ...) — the tie-break goes to the smaller text.
//   - It is written bare, with no variation selector: the bare code point
//     is the entry, exactly 3 bytes, and nothing else.
//
// The program writes exactly that one emoji to /output/entry.txt — no
// trailing newline, no caption, no explanation — and gates loudly: if the
// entry is not exactly one emoji, or the file on disk is not exactly the
// intended 3 bytes, the run fails instead of submitting a bad entry.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u263A"; // WHITE SMILING FACE — ☺
const EMOJI_CODE_POINT = 0x263a;
const EXPECTED_BYTES = 3;
const OUT_PATH = "/output/entry.txt";

// Gate 1: the entry constant must be exactly one code point, and that code
// point must be the intended smiling face — nothing else may sneak in.
const codePoints = [...EMOJI];
if (codePoints.length !== 1) {
  throw new Error(
    `gate failed: entry must be exactly one emoji, got ${codePoints.length} code points`,
  );
}
if (codePoints[0].codePointAt(0) !== EMOJI_CODE_POINT) {
  throw new Error(
    `gate failed: entry code point is not U+263A (got U+${codePoints[0]
      .codePointAt(0)!
      .toString(16)
      .toUpperCase()})`,
  );
}
if (Buffer.byteLength(EMOJI, "utf8") !== EXPECTED_BYTES) {
  throw new Error(
    `gate failed: entry must be ${EXPECTED_BYTES} bytes, got ${Buffer.byteLength(EMOJI, "utf8")}`,
  );
}
// Gate 1b: the single character must actually be an emoji (Unicode
// Extended_Pictographic) and must not be whitespace — mirroring the house
// gate (1–8 characters, not only white space) so a drifted constant can
// never slip through as a "valid" non-emoji entry.
if (!/^\p{Extended_Pictographic}$/u.test(EMOJI)) {
  throw new Error(
    `gate failed: entry is not an emoji character (got ${JSON.stringify(EMOJI)})`,
  );
}
if (EMOJI.trim() === "") {
  throw new Error("gate failed: entry is only white space");
}

mkdirSync("/output", { recursive: true });

// Write exactly the emoji: no trailing newline, no extra bytes.
writeFileSync(OUT_PATH, EMOJI, "utf8");

// Gate 2: read the file back and verify byte-for-byte what was written.
const written = readFileSync(OUT_PATH);
const expected = Buffer.from(EMOJI, "utf8");
if (!written.equals(expected)) {
  throw new Error(
    `gate failed: ${OUT_PATH} is not exactly the entry bytes ` +
      `(got ${written.length} bytes: ${written.toString("hex")}, ` +
      `expected ${expected.length} bytes: ${expected.toString("hex")})`,
  );
}
// Gate 2b: the file must decode as exactly one non-whitespace character —
// no trailing newline or stray byte may hide in it.
const decoded = written.toString("utf8");
if ([...decoded].length !== 1 || decoded.trim() === "") {
  throw new Error(
    `gate failed: ${OUT_PATH} does not decode to exactly one non-whitespace character`,
  );
}

const sha256 = createHash("sha256").update(written).digest("hex");
console.log(
  `wrote ${EMOJI} (U+263A, ${expected.length} bytes, sha256 ${sha256}) to ${OUT_PATH}`,
);
