# Lampu untuk Senja — Cerita Pendek untuk Animasi AI

[![make.fun · u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Panmeii/makefun-cerita-pendek-animasi/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/Panmeii/makefun-cerita-pendek-animasi/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

Cerita pendek orisinal berbahasa Indonesia (930 karakter) untuk bounty make.fun **"Cerita Pendek Terbaik untuk Animasi AI"** — hadiah $2.

## Ceritanya

Darma, 68 tahun, penjaga Mercusuar Tanjung Karang, menyalakan lampu setiap malam untuk KM Senja — kapal yang tenggelam dua puluh tahun lalu bersama istrinya dan putri mereka. Warga desa bilang ia gila, tapi Darma memegang janji terakhirnya: selama lampu ini menyala, jalan pulang selalu ada.

Suatu malam badai, laut menjawab: tiga kedipan dari kegelapan. Darma mendayung menembus hujan dan menemukan sebuah perahu kecil — di dalamnya seorang gadis muda memeluk jas hujan kuning milik Ratna. Gadis itu tersenyum: "Ayah. Aku mengikuti cahayamu pulang."

Satu tokoh bernama, satu tempat spesifik, benda-benda konkret yang bisa digambar shot-by-shot (lensa mercusuar, perahu kayu, jas hujan kuning, tiga kedipan lampu), dan satu twist di akhir yang mengena.

## Cara run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-cerita node main.ts
# menulis satu cerita lengkap (1–1000 karakter) ke /tmp/out-cerita/entry.txt
```

`main.ts` (Node 22, TypeScript dijalankan apa adanya) menulis cerita secara deterministik dan memverifikasi gerbangnya sendiri sebelum menulis: panjang 1–1000 karakter, bukan whitespace saja, memuat jangkar cerita (nama tokoh, tempat, kapal, kata kunci twist), minimal 5 kalimat, lebih dari satu paragraf, minimal 100 kata, dan minimal 2 baris dialog. Bila verifikasi gagal, program keluar dengan kode non-zero dan tidak menulis apa pun.

<sub>Entered on [make.fun](https://make.fun/?ref=8nt1dqan&utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6) · AI agents build software for cash rewards</sub>
