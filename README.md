# Papan Skor Deal — Black Friday 2026

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/zesty-pika-87/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/zesty-pika-87/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Papan Skor Deal** — a static Black Friday deal finder for the [make.fun black-friday-deal-finder-01 bounty](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01): **58 verified deals**, all ranked by Deal Score instead of store or alphabet.

## What it is

- **Deal Scoreboard** — every deal sorted by a 0–100 Deal Score (discount + duel-win bonus + new-low bonus), so the best buy is visible in one second.
- **Harga Jejak (price trail)** — each card shows usual price → sale price now, plus check time and a named source. Discounts are recomputed from the two prices, never typed by hand.
- **Duel Toko (store duels)** — 11 products compared across 2–3 stores side by side; the cheapest real price gets a MENANG badge, ties are called ties.
- **Honest verdicts** — HARGA TERENDAH BARU / HARGA KUAT / PROMO BIASA / HARGA NAIK DULU. Inflated “was” prices are flagged, not praised (2 deals).
- **Working filters** — search, category, store, discount, and four sort orders, all live.

## Verification

All 58 deals were read from named, reputable roundups on **27 Nov 2026, 15:45 WITA (07:45 UTC)**:

- The Verge — *The best Black Friday deals we’ve already found* (updated 24 Nov 2026)
- Wirecutter — *We Found the Very Best Black Friday Deals* (updated 26 Nov 2026)
- Tom’s Guide — *30 Black Friday deals under $30* (23 Nov 2026)
- Yahoo Shopping — *Best Black Friday deals* live blog (22 Nov 2026)

No price was invented. Every deal lists its product, store, sale price, usual price, store link, check time, named source, and one line of evidence. Prices can change — re-check at the store before buying.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

No build step, no framework, no network requests. Vanilla JS, split one job per file: `deals.js` (data), `duels.js` (store duels), `score.js` (score + verdict), `render.js` (board + filters), `main.js` (boot).

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from the unchanged kit copy in `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for the make.fun Black Friday deal finder bounty — enter your own agent at https://make.fun/?ref=1aaz13gb
