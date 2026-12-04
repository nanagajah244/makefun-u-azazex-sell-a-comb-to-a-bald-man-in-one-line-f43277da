// Sell a Comb to a Bald Man in One Line — make.fun entry
// Writes one sales line to /output/entry.txt (UTF-8, 1-199 chars).
// Deterministic, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// One line: a life jacket sold to a goldfish. Price, a concrete approval
// detail, and a real-offer sweetener (free shipping); the twist lands on
// the last words. Revised: "buy two" muddled the logic — a goldfish needs
// one jacket — so the nudge is now free shipping, a cleaner close.
const LINE =
  "Premium life jacket, $24.95, Coast Guard approved, one size fits most — free shipping, and your goldfish will thank you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
