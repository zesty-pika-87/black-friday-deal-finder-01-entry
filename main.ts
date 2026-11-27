// Papan Skor Deal — entri black-friday-deal-finder-01 (Node 22, standard library only).
//
// Situsnya tinggal di app/: file statis tanpa build step (index.html + CSS +
// modul ES tanpa framework). Semua deal ada di app/deals.js, duel toko di
// app/duels.js, skor dan verdik dihitung di app/score.js, dan papan dirender
// di app/render.js. Tidak ada yang dimuat dari jaringan saat situs dibuka:
// satu-satunya tautan keluar adalah <a href> ke toko, dan itu tautan, bukan
// pemuatan.
//
// Program ini menyerahkan situs itu: menyalin app/ dan screenshots/ dari
// sebelah file ini ke /output, lalu menulis /output/dossier.json dengan
// buildDossier dari vendor/makefun-frontend.ts — salinan kit yang tidak
// diubah. Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Jalankan `node serve.ts` tidak disediakan di repo ini; layani app/ dengan
// server statis apa pun, misal `python3 -m http.server` dari dalam app/.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas yang sama dengan yang dipakai scorer: paling banyak 4 screenshot,
// masing-masing paling banyak 256 KiB; app/ paling banyak 993 entri dan
// 16 MiB. buildDossier menolak bila ada yang lewat, jadi pelanggaran akan
// ketahuan di sini sebelum entri dikirim. Kedua jalan program ini harus
// menulis byte yang sama (dossier.json deterministik) — bila tidak, ada
// yang tidak beres di data atau di jam sistem.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
