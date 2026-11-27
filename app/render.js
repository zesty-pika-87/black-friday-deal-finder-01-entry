// Render papan: kartu deal (dengan Harga Jejak), bagian Duel Toko, dan
// filter yang benar-benar bekerja (cari + kategori + toko + diskon +
// urutan). Semua teks kartu berasal dari deals.js / duels.js / score.js.

import { deals, CHECKED } from "./deals.js";
import { duels } from "./duels.js";
import {
  discountPct,
  savedAmount,
  dealScore,
  dealVerdict,
  verdictClass,
  money,
  sortByScore,
} from "./score.js";

const board = document.getElementById("board");
const duelBoard = document.getElementById("duel-board");
const countLine = document.getElementById("count-line");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const sortSelect = document.getElementById("sort");
const activeFilters = document.getElementById("active-filters");

const CATEGORIES = [
  "Audio",
  "TV & Streaming",
  "Gaming",
  "Smart Home",
  "Tech",
  "Wearables",
  "Toys & Kids",
  "Home & Kitchen",
  "Fashion & Travel",
  "Tools",
];

function shortSource(deal) {
  return deal.source.split(" — ")[0];
}

function checkedLabel() {
  const d = new Date(CHECKED);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  }) + " UTC";
}

function dealCard(deal, rank) {
  const pct = discountPct(deal);
  const score = dealScore(deal);
  const verdict = dealVerdict(deal);
  const el = document.createElement("article");
  el.className = "deal";
  el.innerHTML =
    '<div class="deal-top">' +
    '<span class="rank">#' + rank + '</span>' +
    '<span class="score" title="Skor Deal 0–100">' + score + '<small>/100</small></span>' +
    "</div>" +
    '<h3 class="deal-title"></h3>' +
    '<div class="deal-meta"><span class="store"></span><span class="cat"></span></div>' +
    '<div class="trail" aria-label="Harga Jejak">' +
    '<span class="was"></span><span class="arrow">→</span>' +
    '<span class="now"></span>' +
    '<span class="pct">-' + pct + '%</span>' +
    "</div>" +
    '<span class="verdict ' + verdictClass(deal) + '">' + verdict + "</span>" +
    '<p class="evidence"></p>' +
    '<div class="proof">Dicek <b></b> · Sumber: <span></span></div>' +
    '<a class="buy" target="_blank" rel="noopener">Lihat di <span></span> ↗</a>';
  el.querySelector(".deal-title").textContent = deal.title;
  el.querySelector(".store").textContent = deal.store;
  el.querySelector(".cat").textContent = deal.category;
  el.querySelector(".was").textContent = money(deal.was);
  el.querySelector(".now").textContent = money(deal.price);
  el.querySelector(".evidence").textContent = deal.evidence;
  el.querySelector(".proof b").textContent = checkedLabel();
  el.querySelector(".proof span").textContent = shortSource(deal);
  const buy = el.querySelector(".buy");
  buy.href = deal.url;
  buy.querySelector("span").textContent = deal.store;
  return el;
}

function duelCard(duel) {
  const el = document.createElement("article");
  el.className = "duel";
  let rows = "";
  for (const p of duel.prices) {
    const pct = Math.round(((p.was - p.price) / p.was) * 100);
    const pctLabel = pct >= 0 ? "-" + pct + "%" : "+" + -pct + "% di atas biasa";
    rows +=
      '<div class="duel-row' + (p.winner ? " winner" : "") + '">' +
      '<span class="duel-store">' + p.store + "</span>" +
      '<span class="duel-price">' + money(p.price) + "</span>" +
      '<span class="duel-was">' + money(p.was) + " · " + pctLabel + "</span>" +
      (p.winner ? '<span class="win-badge">MENANG</span>' : '<span class="win-badge empty"></span>') +
      '<a class="duel-link" href="' + p.url + '" target="_blank" rel="noopener">Lihat ↗</a>' +
      "</div>";
  }
  el.innerHTML =
    '<h3 class="duel-title"></h3><p class="duel-note"></p>' + rows;
  el.querySelector(".duel-title").textContent = duel.product;
  el.querySelector(".duel-note").textContent = duel.note;
  return el;
}

function currentFilters() {
  return {
    q: searchInput.value.trim().toLowerCase(),
    cat: categorySelect.value,
    store: storeSelect.value,
    disc: discountSelect.value,
    sort: sortSelect.value,
  };
}

function applyFilters() {
  const f = currentFilters();
  let list = deals.filter((d) => {
    if (f.q && !d.title.toLowerCase().includes(f.q) && !d.store.toLowerCase().includes(f.q)) return false;
    if (f.cat !== "all" && d.category !== f.cat) return false;
    if (f.store !== "all" && d.store !== f.store) return false;
    if (f.disc !== "all" && discountPct(d) < Number(f.disc)) return false;
    return true;
  });
  if (f.sort === "score") list = sortByScore(list);
  else if (f.sort === "discount") list = [...list].sort((a, b) => discountPct(b) - discountPct(a));
  else if (f.sort === "price") list = [...list].sort((a, b) => a.price - b.price);
  else if (f.sort === "save") list = [...list].sort((a, b) => savedAmount(b) - savedAmount(a));

  board.textContent = "";
  list.forEach((d, i) => board.appendChild(dealCard(d, i + 1)));
  countLine.textContent =
    list.length + " dari " + deals.length + " deal · diurutkan " +
    (f.sort === "score" ? "Skor Deal tertinggi" : f.sort === "discount" ? "diskon terbesar" : f.sort === "price" ? "harga termurah" : "hemat terbesar");

  const chips = [];
  if (f.q) chips.push("Cari: “" + searchInput.value.trim() + "”");
  if (f.cat !== "all") chips.push("Kategori: " + f.cat);
  if (f.store !== "all") chips.push("Toko: " + f.store);
  if (f.disc !== "all") chips.push("Diskon ≥ " + f.disc + "%");
  const sortLabels = { score: "Skor Deal", discount: "Diskon terbesar", price: "Harga termurah", save: "Hemat terbesar" };
  chips.push("Urut: " + sortLabels[f.sort]);
  activeFilters.textContent = "Filter aktif: " + chips.join(" · ");
}

function fillSelects() {
  for (const c of CATEGORIES) {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    categorySelect.appendChild(o);
  }
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  for (const s of stores) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeSelect.appendChild(o);
  }
}

export function initBoard() {
  fillSelects();
  for (const d of duels) duelBoard.appendChild(duelCard(d));
  for (const el of [searchInput, categorySelect, storeSelect, discountSelect, sortSelect]) {
    el.addEventListener("input", applyFilters);
    el.addEventListener("change", applyFilters);
  }
  applyFilters();
}
