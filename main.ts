// "Lampu untuk Senja" — cerita pendek orisinal untuk animasi AI.
// make.fun bounty: Cerita Pendek Terbaik untuk Animasi AI
// (u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6).
// Writes one complete short story (1-1000 characters) to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Darma, 68 tahun, penjaga Mercusuar Tanjung Karang, menyalakan lampu setiap malam untuk KM Senja\u2014kapal yang tenggelam dua puluh tahun lalu bersama istrinya, Ratna, dan putri mereka yang baru berusia tujuh tahun. Warga desa bilang ia gila. Darma tak peduli; ia memoles lensa, mengisi minyak, dan memutar lampu tepat pukul tujuh, seperti janji terakhirnya pada Ratna: \u201cSelama lampu ini menyala, jalan pulang selalu ada.\u201d\n\nSuatu malam badai, saat ombak menghantam karang, Darma melihat tiga kedipan dari laut\u2014jawaban. Ia mendayung perahu kayunya menembus hujan, mengikuti cahaya itu sampai ke sebuah perahu kecil yang terombang-ambing. Di dalamnya, seorang gadis muda memeluk jas hujan kuning yang sama seperti milik Ratna, basah kuyup dan menggigil.\n\n\u201cSiapa kau?\u201d tanya Darma.\n\nGadis itu menatapnya, lalu tersenyum. \u201cAyah. Aku mengikuti cahayamu pulang.\u201d\n\nDi belakang mereka, lampu mercusuar berputar sekali lagi, seperti mengangguk.";

// --- verifyGate: the house gate only accepts UTF-8 text of 1-1000
// characters, not only whitespace. Fail loudly on anything else. ---
function verifyGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  // The story must be one complete tale: a named character, a specific
  // place, the lost ship, and the twist line that lands the ending.
  const anchors = [
    "Darma",
    "Tanjung Karang",
    "KM Senja",
    "Ratna",
    "Aku mengikuti cahayamu pulang",
    "berputar sekali lagi",
  ];
  for (const anchor of anchors) {
    if (!text.includes(anchor)) {
      throw new Error(`entry is missing its story anchor: ${anchor}`);
    }
  }
  // A real story, not a fragment: several sentences across paragraphs.
  const sentences = text.split(/[.!?]\s+/).filter((s) => s.trim().length > 0);
  if (sentences.length < 5) {
    throw new Error(`entry needs at least 5 sentences, got ${sentences.length}`);
  }
  if (!text.includes("\n\n")) {
    throw new Error("entry must have more than one paragraph");
  }
  // A story this size needs real substance, not a few short lines.
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length < 100) {
    throw new Error(`entry needs at least 100 words, got ${words.length}`);
  }
  // The ending must land as spoken dialogue, not narration alone.
  const spoken = (text.match(/“[^”]+”/g) ?? []).length;
  if (spoken < 2) {
    throw new Error(`entry needs at least 2 spoken lines, got ${spoken}`);
  }
  // No placeholder, no outline markers, no English fallback text.
  for (const banned of ["TODO", "Lorem", "sinopsis", "Outline"]) {
    if (text.includes(banned)) {
      throw new Error(`entry contains banned filler: ${banned}`);
    }
  }
}

verifyGate(STORY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, STORY, "utf8");

// Round-trip check: what landed on disk must be exactly the story.
const written = readFileSync(outFile, "utf8");
if (written !== STORY) {
  console.error("round-trip check failed: file content differs from the story");
  process.exit(1);
}
console.log(
  `wrote ${[...STORY].length} characters to ${outFile}`,
);
