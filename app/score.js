// Skor Deal + verdik: semua angka dihitung dari price dan was, jadi
// diskon yang tampil selalu cocok dengan kedua harga. Rumus skor:
//   skor = diskon% + 10 (bila menang duel toko) + 8 (bila harga
//   terendah baru menurut sumber) + 4 (bila diskon >= 50%),
// dibatasi 0..99. Verdik jujur: harga "was" yang digelembungkan ditandai,
// bukan dipuji.

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function dealScore(deal) {
  const pct = discountPct(deal);
  let score = pct;
  if (deal.duel) score += 10;
  if (deal.newLow) score += 8;
  if (pct >= 50) score += 4;
  if (deal.inflated) score -= 5;
  if (score > 99) score = 99;
  if (score < 5) score = 5;
  return score;
}

export function dealVerdict(deal) {
  if (deal.inflated) return "HARGA NAIK DULU";
  if (deal.newLow) return "HARGA TERENDAH BARU";
  const pct = discountPct(deal);
  if (pct >= 35) return "HARGA KUAT";
  return "PROMO BIASA";
}

export function verdictClass(deal) {
  const v = dealVerdict(deal);
  if (v === "HARGA TERENDAH BARU") return "verdict-newlow";
  if (v === "HARGA KUAT") return "verdict-strong";
  if (v === "HARGA NAIK DULU") return "verdict-inflated";
  return "verdict-routine";
}

export function money(n) {
  const s = Number(n).toFixed(2);
  return "$" + (s.endsWith(".00") ? s.slice(0, -3) : s);
}

// Urutan papan: skor tertinggi dulu; bila seri, diskon lebih besar dulu,
// lalu harga sale lebih murah dulu.
export function sortByScore(list) {
  return [...list].sort((a, b) => {
    const d = dealScore(b) - dealScore(a);
    if (d !== 0) return d;
    const p = discountPct(b) - discountPct(a);
    if (p !== 0) return p;
    return a.price - b.price;
  });
}
