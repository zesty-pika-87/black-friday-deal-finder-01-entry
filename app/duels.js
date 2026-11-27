// Duel Toko: produk yang sama dibandingkan di 2–3 toko berdampingan.
// Harga diambil dari roundup yang sama yang dikutip di deals.js, dibaca
// 27 Nov 2026. Toko termurah yang harganya REAL diberi lencana MENANG;
// bila semua toko sama harganya, ketiganya seri (ditulis apa adanya).
// Tautan mengarah ke halaman pencarian toko untuk produk itu.

export const duels = [
  {
    product: "Apple AirPods Pro 3",
    note: "Tiga toko, harga nyaris sama — Amazon dan Walmart seri termurah.",
    prices: [
      { store: "Amazon", price: 149, was: 249, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", winner: true },
      { store: "Walmart", price: 149, was: 249, url: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3", winner: true },
      { store: "Best Buy", price: 149.99, was: 249, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3", winner: false },
    ],
  },
  {
    product: "Apple AirTag (2nd-gen)",
    note: "Seri tiga toko — $18 di mana-mana, tidak ada yang lebih murah.",
    prices: [
      { store: "Walmart", price: 18, was: 29, url: "https://www.walmart.com/search?q=Apple+AirTag+2nd+generation", winner: true },
      { store: "Best Buy", price: 18, was: 29, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirTag+2nd+generation", winner: true },
      { store: "Amazon", price: 18, was: 29, url: "https://www.amazon.com/s?k=Apple+AirTag+2nd+generation", winner: true },
    ],
  },
  {
    product: "Nothing Ear 3A",
    note: "Seri tiga toko — $69 di Amazon, Walmart, dan Best Buy.",
    prices: [
      { store: "Amazon", price: 69, was: 99, url: "https://www.amazon.com/s?k=Nothing+Ear+3A", winner: true },
      { store: "Walmart", price: 69, was: 99, url: "https://www.walmart.com/search?q=Nothing+Ear+3A", winner: true },
      { store: "Best Buy", price: 69, was: 99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Nothing+Ear+3A", winner: true },
    ],
  },
  {
    product: "Ember Mug 3 (14 oz)",
    note: "Seri dua toko — $99,99 di Amazon dan Best Buy.",
    prices: [
      { store: "Amazon", price: 99.99, was: 149.95, url: "https://www.amazon.com/s?k=Ember+Mug+3+14+ounce", winner: true },
      { store: "Best Buy", price: 99.99, was: 149.95, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Ember+Mug+3+14+ounce", winner: true },
    ],
  },
  {
    product: "JBL Tour One M3",
    note: "Seri dua toko — $149,95 di Amazon dan Best Buy.",
    prices: [
      { store: "Amazon", price: 149.95, was: 449.95, url: "https://www.amazon.com/s?k=JBL+Tour+One+M3", winner: true },
      { store: "Best Buy", price: 149.95, was: 449.95, url: "https://www.bestbuy.com/site/searchpage.jsp?st=JBL+Tour+One+M3", winner: true },
    ],
  },
  {
    product: "Bose QuietComfort Headphones Gen 2",
    note: "Seri dua toko — $199 di Amazon dan Best Buy.",
    prices: [
      { store: "Amazon", price: 199, was: 359, url: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones+Gen+2", winner: true },
      { store: "Best Buy", price: 199, was: 359, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Bose+QuietComfort+Headphones+Gen+2", winner: true },
    ],
  },
  {
    product: "Nintendo Switch 2 + Mario Kart World Bundle",
    note: "Amazon dan Walmart seri $499; Best Buy $0,99 lebih mahal.",
    prices: [
      { store: "Amazon", price: 499, was: 549.99, url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+Bundle", winner: true },
      { store: "Walmart", price: 499, was: 549.99, url: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+Bundle", winner: true },
      { store: "Best Buy", price: 499.99, was: 549.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+Bundle", winner: false },
    ],
  },
  {
    product: "Away The Bigger Carry-On",
    note: "Seri tiga toko — $206 di Away, Amazon, dan Dick's.",
    prices: [
      { store: "Away", price: 206, was: 275, url: "https://www.awaytravel.com/", winner: true },
      { store: "Amazon", price: 206, was: 275, url: "https://www.amazon.com/s?k=Away+The+Bigger+Carry-On", winner: true },
      { store: "Dick's Sporting Goods", price: 206, was: 275, url: "https://www.dickssportinggoods.com/search/SearchDisplay?searchTerm=Away+Bigger+Carry-On", winner: true },
    ],
  },
  {
    product: "Mixing Bowls Stainless + Tutup",
    note: "Amazon dan Wayfair seri $24; Walmart $53 — hampir dua kali lipat.",
    prices: [
      { store: "Amazon", price: 24, was: 50, url: "https://www.amazon.com/s?k=stainless+steel+mixing+bowls+with+lids", winner: true },
      { store: "Wayfair", price: 24, was: 50, url: "https://www.wayfair.com/keyword.php?keyword=stainless+steel+mixing+bowls+with+lids", winner: true },
      { store: "Walmart", price: 53, was: 50, url: "https://www.walmart.com/search?q=stainless+steel+mixing+bowls+with+lids", winner: false },
    ],
  },
  {
    product: "Hisense CanvasTV 55 inci (2026)",
    note: "Amazon $2 lebih murah dari Best Buy untuk ukuran yang sama.",
    prices: [
      { store: "Amazon", price: 697.99, was: 1499.99, url: "https://www.amazon.com/s?k=Hisense+CanvasTV+55+inch+2026", winner: true },
      { store: "Best Buy", price: 699.99, was: 1499.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+CanvasTV+55+inch+2026", winner: false },
    ],
  },
  {
    product: "Apple Watch Series 12 (GPS, 42mm)",
    note: "Amazon dan Walmart seri $299; Target $300.",
    prices: [
      { store: "Amazon", price: 299, was: 399, url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm", winner: true },
      { store: "Walmart", price: 299, was: 399, url: "https://www.walmart.com/search?q=Apple+Watch+Series+12+42mm", winner: true },
      { store: "Target", price: 300, was: 400, url: "https://www.target.com/s?searchTerm=Apple+Watch+Series+12+42mm", winner: false },
    ],
  },
];
