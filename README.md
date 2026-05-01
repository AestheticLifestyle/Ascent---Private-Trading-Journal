# AXIOM / TERMINAL

A trading command center with a triple-confluence signal engine, risk-based
position sizing, and a persistent 30-day trade journal. Runs on a built-in
simulated price feed — no API keys required.

Dark-mode terminal aesthetic. Emerald for bulls, rose for bears.

![Tech](https://img.shields.io/badge/React-18-61dafb) ![Tech](https://img.shields.io/badge/Vite-5-646cff) ![Tech](https://img.shields.io/badge/Tailwind-3-06b6d4) ![Tech](https://img.shields.io/badge/Recharts-2-ff6b9d)

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

## Project layout

```
axiom-terminal/
├── src/
│   ├── App.jsx                      # Root app
│   ├── main.jsx                     # React entry
│   ├── TradingCommandCenter.jsx     # The dashboard — all UI lives here
│   ├── index.css                    # Tailwind directives
│   ├── hooks/
│   │   ├── useRollingSeries.js      # Builds an indicator series from ticks
│   │   └── useEconomicCalendar.js   # Static high-impact event calendar
│   └── lib/
│       └── indicators.js            # EMA, SMA, RSI, MACD, signal engine
├── public/
│   └── favicon.svg
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Build for production

```bash
npm run build
npm run preview   # Serve the built dist/ locally to sanity-check
```

Deploy the `dist/` folder to Vercel, Netlify, Cloudflare Pages, or any static
host.

---

## Customizing

- **Add a new asset** — edit the `ASSETS` object in `src/lib/constants.js`.
- **Change the strategy** — `evaluateSignal()` in `src/lib/indicators.js`.
  Replace EMA/RSI/MACD with whatever confluence you actually trade.
- **Adjust risk defaults** — `accountBalance` and `riskPct` are state values
  near the top of `src/TradingCommandCenter.jsx`. Change the initial values.
- **Edit the economic calendar** — entries live in `src/lib/bigEvents.js`.

---

## Trade journal

Every trade you log is saved to `localStorage` under the key
`axiom:journal:trades`. It persists across sessions and refreshes. To reset,
open devtools → Application → Local Storage → delete that key, or run
`localStorage.removeItem("axiom:journal:trades")` in the console.

**Why R-multiples matter:** logging dollars alone doesn't tell you trade
quality. A +$500 win on $1000 risk is 0.5R — mediocre. A +$500 win on $100
risk is 5R — excellent. Same dollar outcome, wildly different quality. Over
time, your total R and profit factor (PF) are the numbers that tell you
whether your edge is real.

---

## Disclaimer

Not financial advice. Simulated data is simulated. Size your positions with
intent, take your stops, and journal everything.
