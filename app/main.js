// Boot papan: hitung ringkasan di header dari data yang sama dengan
// yang dirender, lalu bangun papan + duel.

import { deals } from "./deals.js";
import { discountPct, savedAmount, dealScore } from "./score.js";
import { initBoard } from "./render.js";

function moneyWhole(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

const best = [...deals].sort((a, b) => dealScore(b) - dealScore(a))[0];
const totalSaved = deals.reduce((s, d) => s + savedAmount(d), 0);
const avgPct = Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / deals.length);
const newLows = deals.filter((d) => d.newLow).length;

document.getElementById("stat-deals").textContent = deals.length;
document.getElementById("stat-saved").textContent = moneyWhole(totalSaved);
document.getElementById("stat-avg").textContent = avgPct + "%";
document.getElementById("stat-best").textContent = best.title + " — Skor " + dealScore(best);
document.getElementById("stat-newlow").textContent = newLows + " harga terendah baru";
document.getElementById("checked-line").textContent =
  "Semua harga dibaca dari roundup bereputasi pada 27 Nov 2026, 15:45 WITA (07:45 UTC). Diskon dihitung ulang dari kedua harga.";

initBoard();
