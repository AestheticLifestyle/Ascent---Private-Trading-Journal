// ──────────────────────────────────────────────────────────────
// STATIC DATA & CONFIGURATION
// Shared by components and storage helpers. Change values here
// without hunting through rendering code.
// ──────────────────────────────────────────────────────────────

/* ASSET UNIVERSE — seeds for the simulated price feed */
export const ASSETS = {
  NAS100: { symbol: "NAS100", name: "NASDAQ-100", price: 26560.79, seed: 42, vol: 0.014, trend: 0.00008 },
  SP500:  { symbol: "SP500",  name: "S&P 500",    price: 7119.50,  seed: 17, vol: 0.011, trend: 0.00006 },
  DJ30:   { symbol: "DJ30",   name: "Dow 30",     price: 49293.00, seed: 91, vol: 0.009, trend: 0.00004 },
  BTC:    { symbol: "BTC",    name: "Bitcoin",    price: 74834.00, seed: 33, vol: 0.028, trend: 0.0001 },
  GOLD:   { symbol: "GOLD",   name: "Gold",       price: 4813.30,  seed: 7,  vol: 0.008, trend: 0.00003 },
};

export const NEWS = [
  { time: "09:42", impact: "HIGH", affects: ["NAS100", "SP500"], text: "Fed holds rate at 3.50–3.75%; Powell signals two-sided framework ahead of May 15 transition" },
  { time: "09:31", impact: "HIGH", affects: ["NAS100"],          text: "NVIDIA Q1 capex guidance sends ripple through hyperscaler supply chain — MSFT, META hit" },
  { time: "09:15", impact: "MED",  affects: ["GOLD", "BTC"],     text: "Brent crude breaks $90 as Middle East ceasefire talks stall; safe-haven bid returns" },
  { time: "08:58", impact: "HIGH", affects: ["NAS100", "DJ30"],  text: "March CPI prints 3.3% YoY vs 3.0% est — rate-cut odds for Q3 collapse to 22%" },
  { time: "08:41", impact: "MED",  affects: ["BTC"],             text: "Bitcoin spot ETFs log $412M outflow as risk-off rotation continues into Treasuries" },
  { time: "08:20", impact: "LOW",  affects: ["SP500"],           text: "Earnings season preview: 71% of S&P names report in next 14 sessions, Mag 7 bar at +27% EPS" },
  { time: "08:03", impact: "MED",  affects: ["DJ30"],            text: "Industrial production miss weighs on cyclicals; Caterpillar, Boeing extend declines" },
];

/* localStorage keys — never rename these without a migration. Existing user
   data lives under these exact strings. */
export const JOURNAL_KEY = "axiom:journal:trades";
export const LEDGER_KEY = "axiom:journal:ledger";
export const STARTING_BALANCE_KEY = "axiom:journal:startingBalance";
export const CHECKLIST_KEY = "axiom:checklist:state";
export const CHECKLIST_ITEMS_KEY = "axiom:checklist:items";
export const CHECKLIST_LAST_RESET_KEY = "axiom:checklist:lastReset";
export const MISTAKE_TAGS_KEY = "axiom:mistakes:tags";
export const DAILY_LOSS_KEY = "axiom:settings:maxDailyLossPct";
export const DAILY_TARGET_KEY = "axiom:settings:dailyTargetPct";
export const MONTHLY_TARGET_KEY = "axiom:settings:monthlyTargetPct";
export const RESET_HOUR_KEY = "axiom:settings:resetHour";
export const JOURNAL_ENTRIES_KEY = "axiom:journal:entries";

/* Seed checklist items on first run. User edits are stored separately and
   override these completely after first customization. */
export const SEED_CHECKLIST = [
  { id: "setup", label: "Valid A+ setup per my plan" },
  { id: "risk", label: "Risk sized correctly (≤ my max %)" },
  { id: "news", label: "No high-impact news in next 30min" },
  { id: "emotion", label: "Clear-headed, not revenge-trading" },
  { id: "stop", label: "Stop loss defined, not mental" },
];

/* Seed mistake tags — research on retail trader P&L attribution consistently
   shows these as top causes. User can edit freely. */
export const SEED_MISTAKE_TAGS = [
  { id: "plan", label: "Didn't follow plan" },
  { id: "fomo", label: "FOMO entry" },
  { id: "moved-stop", label: "Moved stop" },
  { id: "revenge", label: "Revenge trade" },
  { id: "oversize", label: "Position too large" },
  { id: "early-exit", label: "Exited too early" },
  { id: "late-exit", label: "Held too long" },
  { id: "no-setup", label: "No valid setup" },
];

/* VANTAGE CFD CONTRACT SPECIFICATIONS

   For accurate lot sizing and profit target math, we need per-symbol
   specs. These are standard Vantage CFD contract conventions (verified
   against Vantage instrument info pages and broad MT5 CFD industry
   norms). If your account tier uses different specs, you can tweak
   these values.

   `dollarPerPointPerLot` = USD gained/lost per 1 point move on 1 lot
   `pointSize`            = how many price units = 1 point (usually 1.00,
                            gold/forex uses 0.01)
   `minLot`               = smallest tradeable lot size (Vantage retail = 0.1
                            for indices, 0.01 for gold/crypto)
   `lotStep`              = increment for rounding (e.g. lot 0.17 rounds to
                            0.2 on indices, 0.02 on gold)

   IMPORTANT: These are conservative industry-standard CFD specs.
   ALWAYS verify against your actual Vantage contract specifications
   tab in MT5 before sizing real trades. */
export const CFD_SPECS = {
  NAS100: {
    label: "NAS100 · Nasdaq 100",
    dollarPerPointPerLot: 1.0,
    pointSize: 1.0,
    minLot: 0.1,
    lotStep: 0.1,
    decimals: 2,
  },
  SP500: {
    label: "SP500 · S&P 500",
    dollarPerPointPerLot: 1.0,
    pointSize: 1.0,
    minLot: 0.1,
    lotStep: 0.1,
    decimals: 2,
  },
  DJ30: {
    label: "DJ30 · Dow 30",
    dollarPerPointPerLot: 1.0,
    pointSize: 1.0,
    minLot: 0.1,
    lotStep: 0.1,
    decimals: 2,
  },
  GER40: {
    label: "GER40 · DAX 40",
    dollarPerPointPerLot: 1.0,
    pointSize: 1.0,
    minLot: 0.1,
    lotStep: 0.1,
    decimals: 2,
  },
  UK100: {
    label: "UK100 · FTSE 100",
    dollarPerPointPerLot: 1.0,
    pointSize: 1.0,
    minLot: 0.1,
    lotStep: 0.1,
    decimals: 2,
  },
  XAUUSD: {
    label: "XAUUSD · Gold",
    dollarPerPointPerLot: 100.0,
    pointSize: 1.0,
    minLot: 0.01,
    lotStep: 0.01,
    decimals: 2,
  },
  BTCUSD: {
    label: "BTCUSD · Bitcoin",
    dollarPerPointPerLot: 1.0,
    pointSize: 1.0,
    minLot: 0.01,
    lotStep: 0.01,
    decimals: 1,
  },
  EURUSD: {
    label: "EURUSD",
    dollarPerPointPerLot: 10.0,
    pointSize: 0.0001,
    minLot: 0.01,
    lotStep: 0.01,
    decimals: 5,
  },
  GBPUSD: {
    label: "GBPUSD",
    dollarPerPointPerLot: 10.0,
    pointSize: 0.0001,
    minLot: 0.01,
    lotStep: 0.01,
    decimals: 5,
  },
  USDJPY: {
    label: "USDJPY",
    dollarPerPointPerLot: 10.0,
    pointSize: 0.01,
    minLot: 0.01,
    lotStep: 0.01,
    decimals: 3,
  },
};
