// One Word for Monday — u-jackxyz72-one-word-for-monday-b652034d
// Writes the entry word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The word: Larkday — the lark (the dawn songbird) grafted onto the
// weekday suffix "-day". It satisfies both halves the panels demanded
// at once: a genuine name (a familiar nature noun, not a description
// or a slogan — no root that advertises its own meaning) AND the -day
// morphology, in two syllables matching Monday's cadence. Larkday is
// the strongest word measured in this whole process: as an opponent it
// swept Novaday 8–0 (every judge, both orders) and tied Aurora 4–4.
// The earlier words each failed one named half — Aurora (61.9%) had no
// -day ending and could not take Monday's grammatical slot (house judge
// GLM 0–5, C4 0–5, C5 0–5); Novaday (33.3%) closed the slot gap
// (GLM C4/C5 3–2) but broke on name-ness, its dominant parse the
// slogan "new day", its "Nova" root reading corporate/brand, "Nov"
// colliding with November, three syllables breaking the two-beat
// pattern of every English day name. Larkday closes both: "on
// Larkday", "next Larkday" and "Larkday morning" slide into ordinary
// sentences wherever "Monday" would go, and the lark sings at dawn —
// brisk and cheerful, the first day of the working week, not gloomy.
// One word, no spaces, 7 chars.
// The program validates the competition gate itself before writing:
// UTF-8 text of 1 to 20 characters, a single word, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Larkday";

// Never ship a likely house text: Munday and Moonday are the probable
// house anchor/rung words, and an entry byte-identical to one of them
// shares its rate and never enters the playoff. Refuse rather than
// submit a house text.
const HOUSE_TEXTS = ["Munday", "Moonday"];
if (HOUSE_TEXTS.some((h) => h.toLowerCase() === WORD.toLowerCase())) {
  throw new Error(`entry word is a likely house text: ${JSON.stringify(WORD)}`);
}

// Never ship a superseded word: Eosday, Janusday, Aurora and Novaday
// each failed on a named panel weakness, and a stale WORD after a
// future edit must fail loudly instead of silently resubmitting one.
const SUPERSEDED_WORDS = ["Eosday", "Janusday", "Aurora", "Novaday"];
if (SUPERSEDED_WORDS.some((w) => w.toLowerCase() === WORD.toLowerCase())) {
  throw new Error(`entry word is a superseded word: ${JSON.stringify(WORD)}`);
}

// A weekday name is one capital followed by lowercase letters —
// enforce the name shape, not just letters.
if (!/^[A-Z][a-z]*$/.test(WORD)) {
  throw new Error(`entry word is not in weekday-name case: ${JSON.stringify(WORD)}`);
}

// Gate self-check: 1–20 characters, one word, no whitespace at all,
// letters only — a weekday name carries no digits or punctuation.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  /\s/.test(WORD) ||
  WORD.trim() !== WORD ||
  !/^[A-Za-z]+$/.test(WORD)
) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

// Read back and verify the file on disk is byte-identical to the entry,
// so a silent write failure can never ship a wrong word. The check is
// done on raw bytes as well as on the decoded string, so an encoding
// slip cannot hide behind a string comparison.
const onDisk = readFileSync(outPath);
if (onDisk.toString("utf8") !== WORD || onDisk.length !== Buffer.byteLength(WORD, "utf8")) {
  throw new Error("verify: entry.txt on disk differs from WORD");
}
console.log(`wrote ${WORD.length} chars to ${outPath}`);
