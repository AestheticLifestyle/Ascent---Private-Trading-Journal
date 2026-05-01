import React, { useState, useEffect, useMemo } from "react";
import {
  LineChart, Line, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, ComposedChart, Bar, Cell
} from "recharts";
import {
  Radio, Zap, Shield, Newspaper, BarChart3, Cpu, Gauge,
  DollarSign, ArrowUpRight, ArrowDownRight, Calendar,
  Circle, CircleDot, BookOpen, Check, X, Trash2, Plus, Trophy,
  Wallet, ArrowDownToLine, ArrowUpFromLine, Settings, PencilLine,
  ArrowLeft, ClipboardCheck, AlertCircle, Tag, AlertTriangle,
  ChevronUp, ChevronDown, Download, Upload, Target,
  Activity, Clock, TrendingUp, TrendingDown, Flame
} from "lucide-react";

import { generateSimulatedSeries, evaluateSignal } from "./lib/indicators.js";
import { useRollingSeries } from "./hooks/useRollingSeries.js";
import { useEconomicCalendar } from "./hooks/useEconomicCalendar.js";
import { toast } from "./lib/toast.js";
import Toaster from "./Toaster.jsx";
import BrandBar from "./components/BrandBar.jsx";
import Hero from "./components/Hero.jsx";
import SettingsModal from "./components/SettingsModal.jsx";
import TradeForm from "./components/TradeForm.jsx";
import CashForm from "./components/CashForm.jsx";
import DayDetail from "./components/DayDetail.jsx";
import EconomicCalendarPanel from "./components/EconomicCalendarPanel.jsx";
import MonthlyGoalPanel from "./components/MonthlyGoalPanel.jsx";
import TopMistakesPanel from "./components/TopMistakesPanel.jsx";
import PreTradeChecklistPanel from "./components/PreTradeChecklistPanel.jsx";
import TimeOfDayPanel from "./components/TimeOfDayPanel.jsx";
import StreakPanel from "./components/StreakPanel.jsx";
import EquityCurvePanel from "./components/EquityCurvePanel.jsx";
import DailyJournalPanel from "./components/DailyJournalPanel.jsx";
import BalanceLedgerPanel from "./components/BalanceLedgerPanel.jsx";
import RiskEnginePanel from "./components/RiskEnginePanel.jsx";
import DailyReviewPanel from "./components/DailyReviewPanel.jsx";
import TradeJournalPanel from "./components/TradeJournalPanel.jsx";
import {
  HeaderStat, JournalStat, Panel, ConfluenceRow, LevelRow,
  CalcRow, ToggleChip, ChartTooltip, SentimentGauge,
} from "./components/panels.jsx";
import {
  ASSETS,
  NEWS,
  CFD_SPECS,
  SEED_CHECKLIST,
  SEED_MISTAKE_TAGS,
} from "./lib/constants.js";
import {
  fmt,
  fmtPct,
  fmtMoney,
  fmtCountdown,
  currentSessionDate,
  csvEscape,
  parseCSV,
} from "./lib/format.js";
import {
  saveJournal,
  loadJournal,
  saveLedger,
  loadLedger,
  saveStartingBalance,
  loadStartingBalance,
  saveChecklist,
  loadChecklist,
  saveChecklistItems,
  loadChecklistItems,
  saveMistakeTags,
  loadMistakeTags,
  saveMaxDailyLossPct,
  loadMaxDailyLossPct,
  saveDailyTargetPct,
  loadDailyTargetPct,
  saveMonthlyTargetPct,
  loadMonthlyTargetPct,
  saveJournalEntries,
  loadJournalEntries,
  saveResetHour,
  loadResetHour,
  saveLastResetDate,
  loadLastResetDate,
} from "./lib/storage.js";
/* ──────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ────────────────────────────────────────────────────────────── */
export default function TradingCommandCenter() {
  const [activeSymbol, setActiveSymbol] = useState("NAS100");
  const [showSMA, setShowSMA] = useState(true);
  const [showBB, setShowBB] = useState(true);
  const [showEMA, setShowEMA] = useState(true);
  const [startingBalance, setStartingBalance] = useState(() => loadStartingBalance());
  const [ledger, setLedger] = useState(() => loadLedger());
  const [riskPct, setRiskPct] = useState(1.0);
  const [pulseKey, setPulseKey] = useState(0);
  const [clock, setClock] = useState(new Date());

  // Cash-event form state (deposit / withdraw / edit starting balance)
  const [showCashForm, setShowCashForm] = useState(false);
  const [cashMode, setCashMode] = useState("DEPOSIT"); // DEPOSIT | WITHDRAW | START
  const [cashAmount, setCashAmount] = useState("");
  const [cashDate, setCashDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [cashNote, setCashNote] = useState("");

  // Journal state (lazy-init from localStorage)
  const [trades, setTrades] = useState(() => loadJournal());
  const [showTradeForm, setShowTradeForm] = useState(false);
  // "pnl" = cumulative trading P&L only (ignores deposits/withdrawals)
  // "equity" = full account balance including cash flows
  const [curveMode, setCurveMode] = useState("pnl");
  const [formSide, setFormSide] = useState("WIN");
  const [formAmount, setFormAmount] = useState("");
  const [formR, setFormR] = useState("");
  const [formSymbol, setFormSymbol] = useState("NAS100");
  const [formSetup, setFormSetup] = useState("");
  const [formNote, setFormNote] = useState("");

  // Risk Engine sizer — user picks a CFD symbol, enters their stop distance
  // in points, and we compute the exact lot size. Optional profit target %
  // shows how many points away TP must be to hit that target.
  const [sizerSymbol, setSizerSymbol] = useState("NAS100");
  const [sizerStopPoints, setSizerStopPoints] = useState("25");
  const [sizerTargetPct, setSizerTargetPct] = useState("2"); // % of balance
  const [formDate, setFormDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [formTime, setFormTime] = useState(() => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  });
  const [formMistakes, setFormMistakes] = useState([]); // tag ids for current trade form
  const [hoveredDay, setHoveredDay] = useState(null);

  // Pre-trade checklist — map of itemId -> boolean. Persists across sessions.
  const [checklist, setChecklist] = useState(() => loadChecklist());
  useEffect(() => { saveChecklist(checklist); }, [checklist]);

  // Daily loss limit as percent of current balance. When today's losses exceed
  // this, the trade form shows a warning banner (non-blocking — you chose
  // optional earlier). Default 2% matches prop-firm rules.
  const [maxDailyLossPct, setMaxDailyLossPct] = useState(() => loadMaxDailyLossPct());
  useEffect(() => { saveMaxDailyLossPct(maxDailyLossPct); }, [maxDailyLossPct]);

  const [dailyTargetPct, setDailyTargetPct] = useState(() => loadDailyTargetPct());
  useEffect(() => { saveDailyTargetPct(dailyTargetPct); }, [dailyTargetPct]);

  const [monthlyTargetPct, setMonthlyTargetPct] = useState(() => loadMonthlyTargetPct());
  useEffect(() => { saveMonthlyTargetPct(monthlyTargetPct); }, [monthlyTargetPct]);

  // Daily journal entries keyed by date (YYYY-MM-DD)
  const [journalEntries, setJournalEntries] = useState(() => loadJournalEntries());
  useEffect(() => { saveJournalEntries(journalEntries); }, [journalEntries]);
  // Form state for today's entry — reset when date changes
  const [journalGood, setJournalGood] = useState("");
  const [journalBad, setJournalBad] = useState("");
  const [journalFocus, setJournalFocus] = useState("");
  const [journalEditingDate, setJournalEditingDate] = useState(null); // null = today, otherwise YYYY-MM-DD for review

  const [resetHour, setResetHour] = useState(() => loadResetHour());
  useEffect(() => { saveResetHour(resetHour); }, [resetHour]);

  // Custom checklist items (user-editable)
  const [checklistItems, setChecklistItems] = useState(() => loadChecklistItems());
  useEffect(() => { saveChecklistItems(checklistItems); }, [checklistItems]);

  // Custom mistake tags (user-editable)
  const [mistakeTags, setMistakeTags] = useState(() => loadMistakeTags());
  useEffect(() => { saveMistakeTags(mistakeTags); }, [mistakeTags]);

  // Settings modal: "checklist" | "mistakes" | "general" | null
  const [settingsView, setSettingsView] = useState(null);

  // Auto-reset checklist on session boundary. Runs once on mount and then
  // every time the reset hour changes.
  useEffect(() => {
    const sessionDate = currentSessionDate(resetHour);
    const lastReset = loadLastResetDate();
    if (lastReset !== sessionDate) {
      setChecklist({});
      saveLastResetDate(sessionDate);
    }
  }, [resetHour]);

  const [selectedDay, setSelectedDay] = useState(null); // YYYY-MM-DD string when viewing a specific day
  const [editingTradeId, setEditingTradeId] = useState(null);
  const [editAmount, setEditAmount] = useState("");
  const [editR, setEditR] = useState("");
  const [editSymbol, setEditSymbol] = useState("NAS100");
  const [editNote, setEditNote] = useState("");
  const [editSetup, setEditSetup] = useState("");
  const [editSide, setEditSide] = useState("WIN");
  const [editMistakes, setEditMistakes] = useState([]);

  // Today's date string for date-picker max attribute (blocks future dates)
  const todayStr = new Date().toISOString().slice(0, 10);

  // Load journal entry for the currently-viewed date (defaults to today)
  // into the form state whenever the target date or entries change.
  useEffect(() => {
    const dateKey = journalEditingDate || todayStr;
    const entry = journalEntries[dateKey];
    setJournalGood(entry?.good || "");
    setJournalBad(entry?.bad || "");
    setJournalFocus(entry?.focus || "");
  }, [journalEditingDate, journalEntries, todayStr]);

  // Persist journal on change
  useEffect(() => { saveJournal(trades); }, [trades]);
  useEffect(() => { saveLedger(ledger); }, [ledger]);
  useEffect(() => { saveStartingBalance(startingBalance); }, [startingBalance]);

  /* ──────────── BALANCE ENGINE ────────────
     currentBalance = startingBalance + Σ(deposits) − Σ(withdrawals) + Σ(trade P&L)
     This is the number the risk engine uses for position sizing, so it stays
     honest as you deposit, withdraw, and book P&L. */
  const netCashFlow = useMemo(
    () => ledger.reduce((s, e) => s + (e.type === "DEPOSIT" ? e.amount : -e.amount), 0),
    [ledger]
  );
  const totalTradePnL = useMemo(
    () => trades.reduce((s, t) => s + t.amount, 0),
    [trades]
  );
  const currentBalance = startingBalance + netCashFlow + totalTradePnL;

  /* ──────────── PRICE DATA LAYER ──────────── */
  const econCalendar = useEconomicCalendar({ daysAhead: 14, maxEvents: 10 });

  const [tickerPrices, setTickerPrices] = useState(() =>
    Object.fromEntries(Object.entries(ASSETS).map(([k, v]) => [k, { price: v.price, change: 0, flash: null, baseline: v.price }]))
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTickerPrices((prev) => {
        const next = { ...prev };
        for (const key of Object.keys(ASSETS)) {
          const p = prev[key].price;
          const v = ASSETS[key].vol * 0.25;
          const shock = (Math.random() - 0.5) * 2 * v;
          const newPrice = p * (1 + shock);
          const change = ((newPrice - prev[key].baseline) / prev[key].baseline) * 100;
          next[key] = {
            price: newPrice, change, baseline: prev[key].baseline,
            flash: newPrice > p ? "up" : newPrice < p ? "down" : prev[key].flash,
          };
        }
        return next;
      });
      setPulseKey((k) => k + 1);
      setClock(new Date());
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const { getSeries: getRollingSeries, version: tickVersion } = useRollingSeries(tickerPrices);

  const series = useMemo(() => {
    const live = getRollingSeries(activeSymbol);
    return live.length > 0 ? live : generateSimulatedSeries(ASSETS[activeSymbol]);
  }, [activeSymbol, tickVersion]);

  const signal = useMemo(
    () => evaluateSignal(series, tickerPrices[activeSymbol].price),
    [series, tickerPrices, activeSymbol]
  );

  /* ──────────── RISK CALC — proper CFD sizing ────────────
     Math:
       idealRiskDollar = balance × riskPct
       stopDollarPerLot = stopPoints × $/point/lot
       rawLots = idealRiskDollar / stopDollarPerLot
       lotSize = max( roundDown(rawLots), minLot )   ← always tradeable
       actualRisk$ = lotSize × stopDollarPerLot
       actualRisk% = (actualRisk$ / balance) × 100

     If the math says 0.083 lots but min is 0.1, we SHOW 0.1 and surface how
     much real risk that implies. The trader decides whether to take it, not
     the calculator. Never show a blank — always give an actionable number. */
  const riskCalc = useMemo(() => {
    const spec = CFD_SPECS[sizerSymbol] || CFD_SPECS.NAS100;
    const idealRiskDollar = currentBalance * (riskPct / 100);
    const stopPoints = parseFloat(sizerStopPoints) || 0;
    const targetPct = parseFloat(sizerTargetPct) || 0;

    // $ risk per lot at this stop distance
    const dollarRiskPerLot = stopPoints * spec.dollarPerPointPerLot;

    // The "ideal" lot size if we could fractionalize to any amount
    const rawLotSize = dollarRiskPerLot > 0 ? idealRiskDollar / dollarRiskPerLot : 0;

    // Round DOWN to the nearest lotStep so we never accidentally overshoot
    // risk at the broker. 0.17 at step 0.1 → 0.1 (not 0.2).
    const flooredLots = Math.floor(rawLotSize / spec.lotStep) * spec.lotStep;

    // Floor the displayed lot size at the broker's minimum. This means if
    // your risk budget is $2 and minimum lot costs $25, we show 0.1 lots
    // with the real (higher) risk clearly called out.
    const showMinForced = rawLotSize > 0 && flooredLots < spec.minLot;
    const lotSize = showMinForced
      ? spec.minLot
      : Math.max(0, parseFloat(flooredLots.toFixed(3)));

    // Actual $ and % risk AT the displayed lot size
    const actualDollarRisk = lotSize * dollarRiskPerLot;
    const actualRiskPct = currentBalance > 0
      ? (actualDollarRisk / currentBalance) * 100
      : 0;
    const riskPctDelta = actualRiskPct - riskPct; // positive = overshooting

    // Profit target math — how many points away must TP be to earn targetPct
    // of balance on this exact position size?
    const targetDollar = currentBalance * (targetPct / 100);
    const targetPoints = lotSize > 0
      ? targetDollar / (lotSize * spec.dollarPerPointPerLot)
      : 0;
    const rrRatio = stopPoints > 0 ? targetPoints / stopPoints : 0;

    // Notional exposure and effective leverage for the curious trader
    // (approximate — uses current display price if available, else 0)
    const notional = lotSize * spec.dollarPerPointPerLot * 1000; // rough
    const leverage = currentBalance > 0 ? notional / currentBalance : 0;

    return {
      spec,
      idealRiskDollar,
      riskDollar: idealRiskDollar,  // alias for older reads
      stopPoints,
      dollarRiskPerLot,
      rawLotSize,
      lotSize,
      showMinForced,
      tradeable: lotSize >= spec.minLot,
      actualDollarRisk,
      actualRiskPct,
      riskPctDelta,
      targetDollar,
      targetPoints,
      rrRatio,
      notional,
      leverage,
    };
  }, [currentBalance, riskPct, sizerSymbol, sizerStopPoints, sizerTargetPct]);

  /* ──────────── JOURNAL ANALYTICS ──────────── */
  const journalStats = useMemo(() => {
    const now = new Date();
    const windowStart = new Date(now.getTime() - 28 * 24 * 60 * 60 * 1000);
    const recent = trades.filter((t) => new Date(t.date) >= windowStart);
    const wins = recent.filter((t) => t.amount > 0);
    const losses = recent.filter((t) => t.amount < 0);
    const totalPnL = recent.reduce((s, t) => s + t.amount, 0);
    const totalR = recent.reduce((s, t) => s + (t.r || 0), 0);
    const winRate = recent.length ? (wins.length / recent.length) * 100 : 0;
    const grossWin = wins.reduce((s, t) => s + t.amount, 0);
    const grossLoss = Math.abs(losses.reduce((s, t) => s + t.amount, 0));
    const profitFactor = grossLoss > 0 ? grossWin / grossLoss : wins.length > 0 ? 99 : 0;

    // For an honest return %, use the balance AT THE START of the 28-day window
    // (starting balance + any cash events and trades that happened BEFORE the
    // window). That way, deposits/withdrawals inside the window don't distort
    // the number.
    const cashBefore = ledger
      .filter((e) => new Date(e.date) < windowStart)
      .reduce((s, e) => s + (e.type === "DEPOSIT" ? e.amount : -e.amount), 0);
    const tradesBefore = trades
      .filter((t) => new Date(t.date) < windowStart)
      .reduce((s, t) => s + t.amount, 0);
    const balanceAtWindowStart = startingBalance + cashBefore + tradesBefore;
    const pnlPct = balanceAtWindowStart > 0 ? (totalPnL / balanceAtWindowStart) * 100 : 0;

    const sorted = [...recent].sort((a, b) => new Date(b.date) - new Date(a.date));
    let streak = 0, streakType = null;
    for (const t of sorted) {
      const type = t.amount > 0 ? "W" : "L";
      if (streakType === null) { streakType = type; streak = 1; }
      else if (streakType === type) streak++;
      else break;
    }
    return { recent, totalPnL, totalR, winRate, profitFactor, pnlPct, streak, streakType, wins: wins.length, losses: losses.length };
  }, [trades, ledger, startingBalance]);

  const calendarData = useMemo(() => {
    const now = new Date();
    const days = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayKey = d.toISOString().slice(0, 10);
      const dayTrades = trades.filter((t) => t.date.slice(0, 10) === dayKey);
      const dayPnL = dayTrades.reduce((s, t) => s + t.amount, 0);
      days.push({ date: d, key: dayKey, pnl: dayPnL, trades: dayTrades, hasData: dayTrades.length > 0 });
    }
    return days;
  }, [trades]);

  // Today's P&L + daily loss guard computation. If losses today exceed the
  // user's maxDailyLossPct of current balance, we show a warning banner.
  const dailyLossState = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const todaysTrades = trades.filter((t) => t.date.slice(0, 10) === today);
    const todaysPnL = todaysTrades.reduce((s, t) => s + t.amount, 0);
    const lossLimit = -Math.abs(currentBalance * (maxDailyLossPct / 100));
    const breached = todaysPnL <= lossLimit;
    const pctUsed = lossLimit !== 0
      ? Math.max(0, Math.min(100, (todaysPnL / lossLimit) * 100))
      : 0;
    return { todaysPnL, todaysTradeCount: todaysTrades.length, lossLimit, breached, pctUsed };
  }, [trades, currentBalance, maxDailyLossPct]);

  // Daily profit target tracking. Symmetric to loss limit — reaching target
  // means "take the day off" which is as important as cutting losses.
  const dailyTargetState = useMemo(() => {
    const target = Math.abs(currentBalance * (dailyTargetPct / 100));
    const hit = dailyLossState.todaysPnL >= target && dailyLossState.todaysTradeCount > 0;
    const pctProgress = target > 0
      ? Math.max(0, Math.min(100, (dailyLossState.todaysPnL / target) * 100))
      : 0;
    return { target, hit, pctProgress };
  }, [currentBalance, dailyTargetPct, dailyLossState.todaysPnL, dailyLossState.todaysTradeCount]);

  // Monthly goal state — aggregates MTD P&L from journal trades in the
  // current calendar month, computes the target dollar amount from
  // starting-of-month equity, and projects whether the user is on pace.
  // Trading days remaining treat Mon-Fri as trading days (simple approximation
  // that works for NAS100/SP500/forex). Weekends are skipped.
  const monthlyGoalState = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 0); // last day of month
    const monthLabel = now.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

    // MTD P&L from trades in this month
    let mtdPnL = 0;
    let mtdR = 0;
    let mtdTrades = 0;
    for (const t of trades) {
      const td = new Date(t.date);
      if (td.getFullYear() === year && td.getMonth() === month) {
        mtdPnL += Number(t.amount) || 0;
        mtdR += Number(t.rMultiple) || 0;
        mtdTrades += 1;
      }
    }

    // MTD net cash flow (deposits − withdrawals this month). Needed so that
    // start-of-month equity reverses any intra-month ledger movements —
    // otherwise a big withdrawal this month collapses the % goal baseline
    // and progress blows past 100%.
    let mtdNetCashFlow = 0;
    for (const e of ledger) {
      const ed = new Date(e.date);
      if (ed.getFullYear() === year && ed.getMonth() === month) {
        mtdNetCashFlow += e.type === "DEPOSIT" ? e.amount : -e.amount;
      }
    }

    // Start-of-month equity, reversing this month's trade P&L AND cash flows.
    const somEquity = currentBalance - mtdPnL - mtdNetCashFlow;
    // Guard: if somEquity ends up near zero or negative (e.g. fresh account,
    // full withdrawal), fall back to currentBalance so the goal still makes
    // sense instead of dividing by a tiny number.
    const goalBase = somEquity > 100 ? somEquity : Math.max(currentBalance, 100);
    const targetDollar = Math.abs(goalBase * (monthlyTargetPct / 100));
    const pctProgress = targetDollar > 0
      ? Math.max(0, Math.min(100, (mtdPnL / targetDollar) * 100))
      : 0;
    const hit = mtdPnL >= targetDollar && targetDollar > 0;
    const remaining = Math.max(0, targetDollar - mtdPnL);

    // Trading days remaining this month (Mon-Fri, not counting today if we're
    // past market close, but we keep it simple: today counts as remaining).
    let tradingDaysRemaining = 0;
    for (let d = new Date(now.getFullYear(), now.getMonth(), now.getDate()); d <= monthEnd; d.setDate(d.getDate() + 1)) {
      const dow = d.getDay();
      if (dow !== 0 && dow !== 6) tradingDaysRemaining += 1;
    }
    let tradingDaysTotal = 0;
    for (let d = new Date(monthStart); d <= monthEnd; d.setDate(d.getDate() + 1)) {
      const dow = d.getDay();
      if (dow !== 0 && dow !== 6) tradingDaysTotal += 1;
    }
    const tradingDaysElapsed = Math.max(0, tradingDaysTotal - tradingDaysRemaining);

    // Required daily $ and R to finish the month at target
    const neededPerDay = tradingDaysRemaining > 0 ? remaining / tradingDaysRemaining : 0;
    const avgR = mtdTrades > 0 ? mtdR / mtdTrades : 0;
    const riskPerTrade = Math.abs(currentBalance * (1 / 100)); // default 1% — approximation
    const neededRPerDay = riskPerTrade > 0 ? neededPerDay / riskPerTrade : 0;

    // Pace: are we ahead/behind schedule based on elapsed fraction of month?
    const timePct = tradingDaysTotal > 0 ? (tradingDaysElapsed / tradingDaysTotal) * 100 : 0;
    const paceDelta = pctProgress - timePct; // positive = ahead, negative = behind

    return {
      monthLabel,
      mtdPnL, mtdR, mtdTrades, avgR,
      targetDollar, remaining, pctProgress, hit,
      tradingDaysRemaining, tradingDaysTotal, tradingDaysElapsed,
      neededPerDay, neededRPerDay,
      timePct, paceDelta,
      somEquity,
    };
  }, [trades, ledger, currentBalance, monthlyTargetPct]);

  // Mistake tag analytics — aggregate tags across recent losing trades so the
  // user sees which patterns dominate their losses.
  const mistakeStats = useMemo(() => {
    const counts = {};
    for (const t of journalStats.recent) {
      if (t.amount >= 0 || !t.mistakes) continue;
      for (const tag of t.mistakes) {
        counts[tag] = (counts[tag] || 0) + 1;
      }
    }
    const total = Object.values(counts).reduce((s, n) => s + n, 0);
    const ranked = Object.entries(counts)
      .map(([id, count]) => {
        const tag = mistakeTags.find(m => m.id === id);
        return { id, label: tag ? tag.label : id, count, pct: total ? (count / total) * 100 : 0 };
      })
      .sort((a, b) => b.count - a.count);
    return { ranked, total };
  }, [journalStats.recent, mistakeTags]);

  const maxDayAbs = useMemo(
    () => Math.max(1, ...calendarData.map((d) => Math.abs(d.pnl))),
    [calendarData]
  );

  /* ──────────── STREAK & MOMENTUM ANALYTICS ────────────
     Shows the trader their current form — hot/cold, recent vs long-term win
     rate. Traders on a loss streak benefit most from seeing this in their
     face; winning streaks also reveal themselves as potential over-confidence
     risk zones. */
  const streakStats = useMemo(() => {
    // Sort chronologically (oldest first) for streak walking
    const chrono = [...trades].sort((a, b) => new Date(a.date) - new Date(b.date));

    // Current streak — walk backwards from most recent
    let currentStreak = 0;
    let currentType = null;
    for (let i = chrono.length - 1; i >= 0; i--) {
      const t = chrono[i].amount > 0 ? "W" : "L";
      if (currentType === null) { currentType = t; currentStreak = 1; }
      else if (currentType === t) currentStreak++;
      else break;
    }

    // Best W and L streaks ever — useful context for "am I in a record bad run?"
    let bestWin = 0, bestLoss = 0, running = 0, runningType = null;
    for (const trade of chrono) {
      const t = trade.amount > 0 ? "W" : "L";
      if (t === runningType) running++;
      else { runningType = t; running = 1; }
      if (t === "W" && running > bestWin) bestWin = running;
      if (t === "L" && running > bestLoss) bestLoss = running;
    }

    // Last-10 vs last-30 win rate. If you're better over 10 than 30, you're
    // trending up. Worse over 10 means the recent form is slipping.
    const last10 = chrono.slice(-10);
    const last30 = chrono.slice(-30);
    const wrLast10 = last10.length ? (last10.filter(t => t.amount > 0).length / last10.length) * 100 : 0;
    const wrLast30 = last30.length ? (last30.filter(t => t.amount > 0).length / last30.length) * 100 : 0;
    const trending = wrLast10 - wrLast30;

    // Days since last losing trade (streak safety gauge)
    let daysSinceLoss = null;
    for (let i = chrono.length - 1; i >= 0; i--) {
      if (chrono[i].amount < 0) {
        daysSinceLoss = Math.floor((Date.now() - new Date(chrono[i].date).getTime()) / 86400000);
        break;
      }
    }

    return {
      currentStreak,
      currentType,
      bestWin,
      bestLoss,
      wrLast10,
      wrLast30,
      last10Count: last10.length,
      trending,
      daysSinceLoss,
    };
  }, [trades]);

  /* ──────────── TIME-OF-DAY PERFORMANCE ────────────
     Breaks P&L down by hour of day. For NY session traders the classic
     pattern is: good open, choppy lunch, decent close. The gold here is
     discovering your own personal "revenge hour" — the hour where losses
     cluster because that's when you emotionally overtrade. */
  const hourlyStats = useMemo(() => {
    const recent = journalStats.recent;
    if (recent.length === 0) return { buckets: [], maxAbs: 1, activeHours: 0 };

    // Bucket by hour (0-23, local)
    const buckets = Array.from({ length: 24 }, (_, hour) => ({
      hour,
      pnl: 0,
      count: 0,
      wins: 0,
    }));

    for (const t of recent) {
      // Skip trades anchored to noon UTC (those are backfilled trades with
      // no real time info — including them would falsely concentrate mass
      // at noon. Real-time trades use full current timestamp.)
      const d = new Date(t.date);
      const minutes = d.getMinutes();
      const seconds = d.getSeconds();
      if (d.getUTCHours() === 12 && minutes === 0 && seconds === 0) continue;
      const hour = d.getHours();
      buckets[hour].pnl += t.amount;
      buckets[hour].count += 1;
      if (t.amount > 0) buckets[hour].wins += 1;
    }

    const activeHours = buckets.filter(b => b.count > 0).length;
    const maxAbs = Math.max(1, ...buckets.map(b => Math.abs(b.pnl)));
    return { buckets, maxAbs, activeHours };
  }, [journalStats.recent]);

  /* Find best and worst hour for the coaching line */
  const hourlyInsight = useMemo(() => {
    if (hourlyStats.activeHours === 0) return null;
    const active = hourlyStats.buckets.filter(b => b.count > 0);
    if (active.length === 0) return null;
    const best = active.reduce((a, b) => b.pnl > a.pnl ? b : a);
    const worst = active.reduce((a, b) => b.pnl < a.pnl ? b : a);
    return { best, worst };
  }, [hourlyStats]);

  const addTrade = () => {
    const amt = parseFloat(formAmount);
    if (!amt || isNaN(amt)) return;

    // Guard against future dates — snap to today if someone types one in
    const pickedDate = formDate > todayStr ? todayStr : formDate;

    // Combine the picked date with the picked time, interpreted as local time.
    // Falls back to the current HH:MM if the time field was somehow cleared.
    const now = new Date();
    const fallbackTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const pickedTime = /^\d{2}:\d{2}$/.test(formTime) ? formTime : fallbackTime;
    const dateIso = new Date(`${pickedDate}T${pickedTime}:00`).toISOString();

    const signed = formSide === "WIN" ? Math.abs(amt) : -Math.abs(amt);
    const rVal = parseFloat(formR);
    const newTrade = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
      date: dateIso,
      symbol: formSymbol,
      amount: signed,
      r: isNaN(rVal) ? null : (formSide === "WIN" ? Math.abs(rVal) : -Math.abs(rVal)),
      setup: formSetup.trim(),
      note: formNote.trim(),
      // Mistake tags are only meaningful on losing trades; strip for wins.
      mistakes: formSide === "LOSS" ? formMistakes : [],
    };
    setTrades((prev) => [newTrade, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
    setFormAmount(""); setFormR(""); setFormNote(""); setFormSetup("");
    setFormDate(todayStr);
    const resetNow = new Date();
    setFormTime(`${String(resetNow.getHours()).padStart(2, "0")}:${String(resetNow.getMinutes()).padStart(2, "0")}`);
    setFormMistakes([]);
    setShowTradeForm(false);
  };

  const deleteTrade = (id) => setTrades((prev) => prev.filter((t) => t.id !== id));

  const startEditTrade = (t) => {
    setEditingTradeId(t.id);
    setEditAmount(Math.abs(t.amount).toString());
    setEditR(t.r != null ? Math.abs(t.r).toString() : "");
    setEditSymbol(t.symbol);
    setEditNote(t.note || "");
    setEditSetup(t.setup || "");
    setEditSide(t.amount >= 0 ? "WIN" : "LOSS");
    setEditMistakes(t.mistakes || []);
  };

  const cancelEditTrade = () => {
    setEditingTradeId(null);
    setEditAmount(""); setEditR(""); setEditNote(""); setEditSetup(""); setEditMistakes([]);
  };

  const saveEditTrade = (id) => {
    const amt = parseFloat(editAmount);
    if (!amt || isNaN(amt)) return;
    const signed = editSide === "WIN" ? Math.abs(amt) : -Math.abs(amt);
    const rVal = parseFloat(editR);
    setTrades((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              amount: signed,
              r: isNaN(rVal) ? null : (editSide === "WIN" ? Math.abs(rVal) : -Math.abs(rVal)),
              symbol: editSymbol,
              note: editNote.trim(),
              setup: editSetup.trim(),
              mistakes: editSide === "LOSS" ? editMistakes : [],
            }
          : t
      )
    );
    cancelEditTrade();
  };

  // Opens the log form pre-filled with a specific date (used from day detail view)
  const openLogForDate = (dateKey) => {
    setFormDate(dateKey);
    setFormAmount(""); setFormR(""); setFormNote("");
    setShowTradeForm(true);
  };

  const addCashEvent = () => {
    const amt = parseFloat(cashAmount);
    if (!amt || isNaN(amt) || amt <= 0) return;

    if (cashMode === "START") {
      setStartingBalance(amt);
    } else {
      const pickedDate = cashDate > todayStr ? todayStr : cashDate;
      const dateIso = pickedDate === todayStr
        ? new Date().toISOString()
        : new Date(`${pickedDate}T12:00:00Z`).toISOString();
      const newEvent = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
        type: cashMode, // DEPOSIT or WITHDRAW
        amount: amt,
        date: dateIso,
        note: cashNote.trim(),
      };
      setLedger((prev) => [newEvent, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
    }
    setCashAmount(""); setCashNote("");
    setCashDate(todayStr);
    setShowCashForm(false);
  };

  const deleteCashEvent = (id) => setLedger((prev) => prev.filter((e) => e.id !== id));

  // Checklist helpers
  const toggleChecklistItem = (id) => setChecklist((prev) => ({ ...prev, [id]: !prev[id] }));
  const resetChecklist = () => setChecklist({});
  const checklistComplete = checklistItems.every((item) => checklist[item.id]);
  const checklistProgress = checklistItems.filter((item) => checklist[item.id]).length;

  // Journal save: writes to the currently-viewed date key (today by default).
  // Skips the entry entirely if all three fields are empty (treats it as delete).
  const saveJournalEntry = () => {
    const dateKey = journalEditingDate || todayStr;
    const good = journalGood.trim();
    const bad = journalBad.trim();
    const focus = journalFocus.trim();
    if (!good && !bad && !focus) {
      // All empty — remove the entry if it exists
      setJournalEntries(prev => {
        if (!prev[dateKey]) return prev;
        const { [dateKey]: _, ...rest } = prev;
        return rest;
      });
      return;
    }
    setJournalEntries(prev => ({
      ...prev,
      [dateKey]: { good, bad, focus, ts: Date.now() }
    }));
  };

  // Journal entries sorted newest-first for the history list
  const journalHistory = useMemo(() => {
    return Object.entries(journalEntries)
      .map(([date, entry]) => ({ date, ...entry }))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [journalEntries]);

  // Equity curve — compute day-by-day closing values over the last 28 days.
  // We build TWO series:
  //   "equity" = full account balance (starting balance + flows + P&L)
  //   "pnl"    = cumulative trading P&L only, ignoring deposits/withdrawals
  // The active `curveMode` decides which is returned. Pure-P&L view is the
  // right default for evaluating trading skill (cash flows aren't trading).
  const equityCurve = useMemo(() => {
    const DAYS = 28;
    const now = new Date();
    const dayKeys = [];
    for (let i = DAYS - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      dayKeys.push(d.toISOString().slice(0, 10));
    }

    // Index all trades and cash events by date
    const tradesByDay = {};
    for (const t of trades) {
      const k = new Date(t.date).toISOString().slice(0, 10);
      tradesByDay[k] = (tradesByDay[k] || 0) + (Number(t.amount) || 0);
    }
    const cashByDay = {};
    for (const e of ledger) {
      const k = new Date(e.date).toISOString().slice(0, 10);
      const signed = e.type === "DEPOSIT" ? e.amount : -e.amount;
      cashByDay[k] = (cashByDay[k] || 0) + signed;
    }

    // Build both series by walking backward from today.
    const equityPoints = [];
    {
      let balance = currentBalance;
      for (let i = dayKeys.length - 1; i >= 0; i--) {
        const k = dayKeys[i];
        equityPoints.unshift({ date: k, balance });
        balance -= (tradesByDay[k] || 0) + (cashByDay[k] || 0);
      }
    }
    const pnlPoints = [];
    {
      // Cumulative P&L at end-of-today within the window
      let cum = 0;
      for (const k of dayKeys) cum += (tradesByDay[k] || 0);
      for (let i = dayKeys.length - 1; i >= 0; i--) {
        const k = dayKeys[i];
        pnlPoints.unshift({ date: k, balance: cum });
        cum -= (tradesByDay[k] || 0);
      }
    }

    // Stats for a given series, with running-peak drawdown calc.
    const statsFor = (points, denomFallback) => {
      const values = points.map(p => p.balance);
      const min = Math.min(...values);
      const max = Math.max(...values);
      const first = values[0];
      const last = values[values.length - 1];
      const range = max - min || 1;
      const change = last - first;
      // Percent change. For equity view, denominator is starting equity.
      // For P&L view, `first` is often 0, so fall back to a meaningful base.
      const denom = Math.abs(first) > 1 ? Math.abs(first) : Math.max(Math.abs(denomFallback), 1);
      const pctChange = (change / denom) * 100;
      // Running peak drawdown: biggest peak-to-trough drop within the window.
      let peak = values[0];
      for (const v of values) if (v > peak) peak = v;
      const currentDrawdown = peak > 0 ? Math.max(0, ((peak - last) / peak) * 100) : 0;
      return { points, min, max, range, first, last, change, pctChange, peak, currentDrawdown };
    };

    // Denominator fallback: starting equity 28 days ago (from equity series).
    const baseEquity = equityPoints[0]?.balance || currentBalance;
    return curveMode === "pnl"
      ? statsFor(pnlPoints, baseEquity)
      : statsFor(equityPoints, baseEquity);
  }, [trades, ledger, currentBalance, curveMode]);

  // Mistake tag toggle for the trade form
  const toggleFormMistake = (id) =>
    setFormMistakes((prev) => prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]);
  const toggleEditMistake = (id) =>
    setEditMistakes((prev) => prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]);

  /* ──────────── SETTINGS HELPERS ────────────
     Editing the checklist items and mistake tags. Uses slug-id creation so
     the user just types a label and we generate a stable id. If the user
     edits a label later, the id stays put so existing trade.mistakes arrays
     don't break. */
  const addChecklistItem = (label) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    const id = `item-${Date.now().toString(36)}`;
    setChecklistItems((prev) => [...prev, { id, label: trimmed }]);
  };
  const updateChecklistItem = (id, label) => {
    setChecklistItems((prev) => prev.map((i) => i.id === id ? { ...i, label } : i));
  };
  const deleteChecklistItem = (id) => {
    setChecklistItems((prev) => prev.filter((i) => i.id !== id));
    setChecklist((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };
  const moveChecklistItem = (id, direction) => {
    setChecklistItems((prev) => {
      const idx = prev.findIndex((i) => i.id === id);
      if (idx === -1) return prev;
      const newIdx = idx + direction;
      if (newIdx < 0 || newIdx >= prev.length) return prev;
      const next = [...prev];
      [next[idx], next[newIdx]] = [next[newIdx], next[idx]];
      return next;
    });
  };
  const resetChecklistToDefault = () => {
    if (confirm("Reset checklist to default items? Your custom items will be lost.")) {
      setChecklistItems(SEED_CHECKLIST);
      setChecklist({});
    }
  };

  const addMistakeTag = (label) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    const id = `tag-${Date.now().toString(36)}`;
    setMistakeTags((prev) => [...prev, { id, label: trimmed }]);
  };
  const updateMistakeTag = (id, label) => {
    setMistakeTags((prev) => prev.map((t) => t.id === id ? { ...t, label } : t));
  };
  const deleteMistakeTag = (id) => {
    setMistakeTags((prev) => prev.filter((t) => t.id !== id));
  };
  const resetMistakeTagsToDefault = () => {
    if (confirm("Reset mistake tags to defaults? Your custom tags will be lost.")) {
      setMistakeTags(SEED_MISTAKE_TAGS);
    }
  };

  /* ──────────── EXPORT / IMPORT ──────────── */
  const exportData = () => {
    try {
      const bundle = {
        version: 2,
        exportedAt: new Date().toISOString(),
        trades,
        ledger,
        startingBalance,
        checklistItems,
        mistakeTags,
        settings: {
          maxDailyLossPct,
          dailyTargetPct,
          resetHour,
        },
      };
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `axiom-journal-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(`Exported ${trades.length} trades + settings as JSON.`);
    } catch (err) {
      toast.error(`Export failed: ${err.message}`);
    }
  };

  const importData = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const bundle = JSON.parse(e.target.result);
        if (!bundle || !Array.isArray(bundle.trades)) {
          toast.error("That doesn't look like a valid AXIOM backup file.");
          return;
        }
        const tradeCount = bundle.trades.length;
        // confirm() stays — this is a destructive overwrite, it MUST block.
        const ok = confirm(
          `Import ${tradeCount} trades and overwrite your current data? This cannot be undone.`
        );
        if (!ok) return;
        setTrades(bundle.trades || []);
        setLedger(bundle.ledger || []);
        if (bundle.startingBalance != null) setStartingBalance(bundle.startingBalance);
        if (Array.isArray(bundle.checklistItems)) setChecklistItems(bundle.checklistItems);
        if (Array.isArray(bundle.mistakeTags)) setMistakeTags(bundle.mistakeTags);
        if (bundle.settings) {
          if (bundle.settings.maxDailyLossPct != null) setMaxDailyLossPct(bundle.settings.maxDailyLossPct);
          if (bundle.settings.dailyTargetPct != null) setDailyTargetPct(bundle.settings.dailyTargetPct);
          if (bundle.settings.resetHour != null) setResetHour(bundle.settings.resetHour);
        }
        toast.success(`Imported ${tradeCount} trades from JSON backup.`);
      } catch (err) {
        toast.error(`Import failed: ${err.message}`);
      }
    };
    reader.onerror = () => toast.error("Couldn't read that file.");
    reader.readAsText(file);
  };

  /* ──────────── CSV EXPORT / IMPORT (TRADES ONLY) ────────────
     CSV is spreadsheet-compatible (Excel, Sheets, Numbers). Import
     APPENDS rather than replaces — safer than JSON import and lets
     you merge trades from elsewhere. csvEscape/parseCSV live in lib/format.js. */
  const exportTradesCSV = () => {
    try {
      const header = ["date", "symbol", "side", "amount", "r", "setup", "note", "mistakes"];
      const rows = trades.map((t) => [
        t.date,
        t.symbol,
        t.amount >= 0 ? "WIN" : "LOSS",
        Math.abs(t.amount).toString(),
        t.r != null ? Math.abs(t.r).toString() : "",
        t.setup || "",
        t.note || "",
        (t.mistakes || []).join("|"),
      ]);
      const csv = [header, ...rows].map((r) => r.map(csvEscape).join(",")).join("\n");
      const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `axiom-trades-${dateStr}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(`Exported ${trades.length} trades as CSV.`);
    } catch (err) {
      toast.error(`CSV export failed: ${err.message}`);
    }
  };

  const importTradesCSV = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        let text = e.target.result;
        if (text.charCodeAt(0) === 0xfeff) text = text.slice(1); // strip BOM
        const rows = parseCSV(text);
        if (rows.length < 2) { toast.error("CSV has no data rows."); return; }
        const header = rows[0].map((h) => h.trim().toLowerCase());
        const idx = (name) => header.indexOf(name);
        const dateI = idx("date"), symI = idx("symbol"), sideI = idx("side"),
              amtI = idx("amount"), rI = idx("r"), setupI = idx("setup"),
              noteI = idx("note"), mistI = idx("mistakes");
        if (dateI < 0 || symI < 0 || sideI < 0 || amtI < 0) {
          toast.error("CSV missing required columns: date, symbol, side, amount.");
          return;
        }
        const parsed = [];
        for (let i = 1; i < rows.length; i++) {
          const r = rows[i];
          const amt = parseFloat(r[amtI]);
          if (isNaN(amt)) continue;
          const side = (r[sideI] || "").trim().toUpperCase();
          const signed = side === "WIN" ? Math.abs(amt) : -Math.abs(amt);
          const rRaw = rI >= 0 ? parseFloat(r[rI]) : NaN;
          parsed.push({
            id: Date.now().toString() + Math.random().toString(36).slice(2, 6) + i,
            date: r[dateI],
            symbol: (r[symI] || "").trim(),
            amount: signed,
            r: isNaN(rRaw) ? null : (side === "WIN" ? Math.abs(rRaw) : -Math.abs(rRaw)),
            setup: setupI >= 0 ? (r[setupI] || "").trim() : "",
            note: noteI >= 0 ? (r[noteI] || "").trim() : "",
            mistakes: mistI >= 0 && r[mistI] ? r[mistI].split("|").map((s) => s.trim()).filter(Boolean) : [],
          });
        }
        if (parsed.length === 0) { toast.error("No valid trade rows found in CSV."); return; }
        // confirm() stays — import modifies existing data, user should acknowledge.
        const ok = confirm(
          `Import ${parsed.length} trades from CSV?\n\nThey will be ADDED to your existing ${trades.length} trades (nothing gets overwritten).`
        );
        if (!ok) return;
        setTrades((prev) => [...parsed, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
        toast.success(`Imported ${parsed.length} trades. Total now: ${trades.length + parsed.length}.`);
      } catch (err) {
        toast.error(`CSV import failed: ${err.message}`);
      }
    };
    reader.onerror = () => toast.error("Couldn't read that file.");
    reader.readAsText(file);
  };

  const activeAsset = ASSETS[activeSymbol];
  const liveP = tickerPrices[activeSymbol];

  const sentimentValue = useMemo(() => {
    let bullScore = 0;
    for (const k of Object.keys(ASSETS)) {
      const liveSeries = getRollingSeries(k);
      const s = liveSeries.length > 0
        ? evaluateSignal(liveSeries, tickerPrices[k].price)
        : evaluateSignal(generateSimulatedSeries(ASSETS[k]), tickerPrices[k].price);
      if (s.direction === "LONG") bullScore += s.confidence;
      else if (s.direction === "SHORT") bullScore -= s.confidence;
    }
    return Math.max(0, Math.min(100, 50 + (bullScore / 5) * 100));
  }, [tickerPrices, tickVersion]);

  return (
    <div className="min-h-screen axm-root" style={{ background: "#000", color: "#c4c4c4", fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      <Toaster />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap');

        :root {
          --axm-bg: #000000;
          --axm-surface: #0a0a0a;
          --axm-surface-2: #141414;
          --axm-champagne: #e5c992;
          --axm-champagne-dim: #c7a871;
          --axm-champagne-faint: rgba(229,201,146,0.12);
          --axm-champagne-line: rgba(229,201,146,0.15);
          --axm-copper: #b87333;
          --axm-copper-dim: #8a5626;
          --axm-text: #e8e8e8;
          --axm-text-dim: #c4c4c4;
          --axm-text-muted: #888;
          --axm-text-faint: #6a6a6a;
          --axm-hairline: rgba(229,201,146,0.12);
          --axm-hairline-bright: rgba(229,201,146,0.22);
        }

        .axm-root { font-feature-settings: 'ss01', 'cv11'; }
        .axm-serif { font-family: 'Playfair Display', Georgia, 'Times New Roman', serif; font-feature-settings: 'lnum'; letter-spacing: -0.01em; }
        .axm-sans { font-family: 'Inter', system-ui, sans-serif; }
        .axm-eyebrow { font-size: 9px; letter-spacing: 3px; color: var(--axm-text-faint); text-transform: uppercase; font-weight: 500; font-family: 'Inter', sans-serif; }
        .axm-champagne { color: var(--axm-champagne); text-shadow: 0 0 14px rgba(229,201,146,0.28); }
        .axm-champagne-plain { color: var(--axm-champagne); }
        .axm-copper { color: var(--axm-copper); }
        .axm-copper-glow { color: var(--axm-copper); text-shadow: 0 0 10px rgba(184,115,51,0.2); }

        .axm-panel {
          background: var(--axm-surface);
          border: 1px solid rgba(229,201,146,0.08);
          border-radius: 3px;
        }
        .axm-panel-head {
          padding: 12px 16px;
          border-bottom: 1px solid var(--axm-hairline);
          display: flex; align-items: center; justify-content: space-between;
        }
        .axm-panel-body { padding: 16px; }

        .axm-hairline { height: 1px; background: var(--axm-hairline); border: 0; }
        .axm-hairline-v { width: 1px; background: var(--axm-hairline); align-self: stretch; }

        .axm-ornament { display: flex; align-items: center; gap: 12px; color: rgba(229,201,146,0.35); font-size: 10px; }
        .axm-ornament::before, .axm-ornament::after { content: ''; flex: 1; height: 1px; background: var(--axm-hairline); }

        .axm-check-on { background: var(--axm-champagne); box-shadow: 0 0 6px rgba(229,201,146,0.4); }
        .axm-check-off { border: 1px solid rgba(229,201,146,0.3); background: transparent; }

        .axm-bar-track { background: rgba(255,255,255,0.04); }
        .axm-bar-fill-champ { background: var(--axm-champagne); box-shadow: 0 0 6px rgba(229,201,146,0.45); }
        .axm-bar-fill-copper { background: var(--axm-copper); box-shadow: 0 0 6px rgba(184,115,51,0.35); }
        .axm-bar-fill-warning { background: #c89b4e; box-shadow: 0 0 6px rgba(200,155,78,0.4); }

        .axm-btn-primary {
          background: transparent;
          border: 1px solid var(--axm-champagne-dim);
          color: var(--axm-champagne);
          font-size: 10px; letter-spacing: 2px; font-weight: 500;
          padding: 6px 12px; border-radius: 2px;
          transition: all 0.15s;
          font-family: 'Inter', sans-serif;
        }
        .axm-btn-primary:hover { background: rgba(229,201,146,0.1); border-color: var(--axm-champagne); }
        .axm-btn-primary:disabled { opacity: 0.35; cursor: not-allowed; }

        .axm-btn-ghost {
          background: transparent; border: 1px solid rgba(229,201,146,0.2);
          color: var(--axm-text-muted);
          font-size: 10px; letter-spacing: 2px; font-weight: 500;
          padding: 6px 12px; border-radius: 2px;
          transition: all 0.15s;
          font-family: 'Inter', sans-serif;
        }
        .axm-btn-ghost:hover { color: var(--axm-text); border-color: rgba(229,201,146,0.4); }

        .axm-input, .axm-select {
          background: #000;
          border: 1px solid rgba(229,201,146,0.15);
          color: var(--axm-text);
          padding: 6px 10px;
          border-radius: 2px;
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          outline: none;
          transition: border-color 0.15s;
        }
        .axm-input:focus, .axm-select:focus { border-color: var(--axm-champagne-dim); }
        .axm-select { cursor: pointer; }

        .axm-tabular { font-variant-numeric: tabular-nums; }

        @keyframes axm-pulse-gold { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes axm-slide-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
        .axm-pulse { animation: axm-pulse-gold 1.8s infinite; }
        .axm-slide-in { animation: axm-slide-in 0.25s ease-out; }

        input[type="range"].axm-range {
          -webkit-appearance: none; appearance: none;
          background: rgba(255,255,255,0.05);
          height: 2px; border-radius: 1px; outline: none;
        }
        input[type="range"].axm-range::-webkit-slider-thumb {
          -webkit-appearance: none; appearance: none;
          width: 12px; height: 12px; border-radius: 50%;
          background: var(--axm-champagne);
          border: 2px solid #000;
          box-shadow: 0 0 8px rgba(229,201,146,0.5);
          cursor: pointer;
        }
        input[type="range"].axm-range-copper::-webkit-slider-thumb {
          background: var(--axm-copper);
          box-shadow: 0 0 8px rgba(184,115,51,0.5);
        }
        input[type="range"].axm-range::-moz-range-thumb {
          width: 12px; height: 12px; border-radius: 50%;
          background: var(--axm-champagne);
          border: 2px solid #000;
          box-shadow: 0 0 8px rgba(229,201,146,0.5);
          cursor: pointer;
        }

        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: rgba(229,201,146,0.15); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(229,201,146,0.3); }

        /* Override Tailwind defaults that leak through */
        .axm-root select, .axm-root input, .axm-root button, .axm-root textarea {
          font-family: 'Inter', system-ui, sans-serif;
        }
      `}</style>

      <BrandBar
        clock={clock}
        checklistComplete={checklistComplete}
        checklistProgress={checklistProgress}
        checklistItemsLength={checklistItems.length}
        onOpenSettings={() => setSettingsView("general")}
      />

      <Hero
        currentBalance={currentBalance}
        journalStats={journalStats}
        dailyLossState={dailyLossState}
        dailyTargetState={dailyTargetState}
      />

      <main className="grid grid-cols-12 gap-4 px-4 py-5 md:gap-6 md:px-8 md:py-7" style={{ background: "#000" }}>

        {/* LEFT */}
        <section className="col-span-12 lg:col-span-3 flex flex-col gap-4 md:gap-6">
          <PreTradeChecklistPanel
            checklist={checklist}
            checklistItems={checklistItems}
            checklistProgress={checklistProgress}
            checklistComplete={checklistComplete}
            toggleChecklistItem={toggleChecklistItem}
            resetChecklist={resetChecklist}
          />

          <BalanceLedgerPanel
            currentBalance={currentBalance}
            startingBalance={startingBalance}
            netCashFlow={netCashFlow}
            totalTradePnL={totalTradePnL}
            ledger={ledger}
            showCashForm={showCashForm}
            setShowCashForm={setShowCashForm}
            cashMode={cashMode}
            setCashMode={setCashMode}
            cashAmount={cashAmount}
            setCashAmount={setCashAmount}
            cashDate={cashDate}
            setCashDate={setCashDate}
            cashNote={cashNote}
            setCashNote={setCashNote}
            todayStr={todayStr}
            addCashEvent={addCashEvent}
            deleteCashEvent={deleteCashEvent}
          />

          <RiskEnginePanel
            riskPct={riskPct}
            setRiskPct={setRiskPct}
            riskCalc={riskCalc}
            maxDailyLossPct={maxDailyLossPct}
            setMaxDailyLossPct={setMaxDailyLossPct}
            dailyTargetPct={dailyTargetPct}
            setDailyTargetPct={setDailyTargetPct}
            currentBalance={currentBalance}
            sizerSymbol={sizerSymbol}
            setSizerSymbol={setSizerSymbol}
            sizerStopPoints={sizerStopPoints}
            setSizerStopPoints={setSizerStopPoints}
            sizerTargetPct={sizerTargetPct}
            setSizerTargetPct={setSizerTargetPct}
          />
        </section>

        {/* CENTER — DAILY REVIEW */}
        <section className="col-span-12 lg:col-span-6 flex flex-col gap-4 md:gap-6">
          <DailyReviewPanel
            dailyLossState={dailyLossState}
            dailyTargetState={dailyTargetState}
            journalStats={journalStats}
            calendarData={calendarData}
          />

          <TopMistakesPanel mistakeStats={mistakeStats} />

          <TimeOfDayPanel hourlyStats={hourlyStats} hourlyInsight={hourlyInsight} />

          <EconomicCalendarPanel econCalendar={econCalendar} />

          <DailyJournalPanel
            journalGood={journalGood}
            setJournalGood={setJournalGood}
            journalBad={journalBad}
            setJournalBad={setJournalBad}
            journalFocus={journalFocus}
            setJournalFocus={setJournalFocus}
            journalEditingDate={journalEditingDate}
            setJournalEditingDate={setJournalEditingDate}
            journalEntries={journalEntries}
            journalHistory={journalHistory}
            todayStr={todayStr}
            saveJournalEntry={saveJournalEntry}
          />
        </section>

        {/* RIGHT: JOURNAL */}
        <section className="col-span-12 lg:col-span-3 flex flex-col gap-4 md:gap-6">
          <TradeJournalPanel
            showTradeForm={showTradeForm}
            setShowTradeForm={setShowTradeForm}
            formSide={formSide}
            setFormSide={setFormSide}
            formAmount={formAmount}
            setFormAmount={setFormAmount}
            formR={formR}
            setFormR={setFormR}
            formSymbol={formSymbol}
            setFormSymbol={setFormSymbol}
            formDate={formDate}
            setFormDate={setFormDate}
            formTime={formTime}
            setFormTime={setFormTime}
            formSetup={formSetup}
            setFormSetup={setFormSetup}
            formNote={formNote}
            setFormNote={setFormNote}
            formMistakes={formMistakes}
            toggleFormMistake={toggleFormMistake}
            mistakeTags={mistakeTags}
            todayStr={todayStr}
            addTrade={addTrade}
            selectedDay={selectedDay}
            setSelectedDay={setSelectedDay}
            editingTradeId={editingTradeId}
            editAmount={editAmount}
            setEditAmount={setEditAmount}
            editR={editR}
            setEditR={setEditR}
            editSide={editSide}
            setEditSide={setEditSide}
            editSymbol={editSymbol}
            setEditSymbol={setEditSymbol}
            editSetup={editSetup}
            setEditSetup={setEditSetup}
            editNote={editNote}
            setEditNote={setEditNote}
            editMistakes={editMistakes}
            toggleEditMistake={toggleEditMistake}
            startEditTrade={startEditTrade}
            cancelEditTrade={cancelEditTrade}
            saveEditTrade={saveEditTrade}
            deleteTrade={deleteTrade}
            calendarData={calendarData}
            maxDayAbs={maxDayAbs}
            hoveredDay={hoveredDay}
            setHoveredDay={setHoveredDay}
            journalStats={journalStats}
            openLogForDate={openLogForDate}
          />

          <StreakPanel streakStats={streakStats} hasTrades={trades.length > 0} />

          <MonthlyGoalPanel
            monthlyGoalState={monthlyGoalState}
            monthlyTargetPct={monthlyTargetPct}
            setMonthlyTargetPct={setMonthlyTargetPct}
          />

          <EquityCurvePanel
            equityCurve={equityCurve}
            curveMode={curveMode}
            setCurveMode={setCurveMode}
          />
        </section>

      </main>

      <SettingsModal
        view={settingsView}
        onClose={() => setSettingsView(null)}
        onSwitchTab={setSettingsView}
        resetHour={resetHour}
        setResetHour={setResetHour}
        riskPct={riskPct}
        dailyTargetPct={dailyTargetPct}
        dailyTargetState={dailyTargetState}
        maxDailyLossPct={maxDailyLossPct}
        dailyLossState={dailyLossState}
        tradesCount={trades.length}
        onExportJSON={exportData}
        onImportJSON={importData}
        onExportCSV={exportTradesCSV}
        onImportCSV={importTradesCSV}
        checklistItems={checklistItems}
        onMoveChecklistItem={moveChecklistItem}
        onUpdateChecklistItem={updateChecklistItem}
        onDeleteChecklistItem={deleteChecklistItem}
        onAddChecklistItem={addChecklistItem}
        onResetChecklist={resetChecklistToDefault}
        mistakeTags={mistakeTags}
        onUpdateMistakeTag={updateMistakeTag}
        onDeleteMistakeTag={deleteMistakeTag}
        onAddMistakeTag={addMistakeTag}
        onResetMistakeTags={resetMistakeTagsToDefault}
      />

      <footer className="border-t border-[#e5c992]/12 px-4 py-2 flex items-center justify-between text-[9px] text-[#555] tracking-widest">
        <div className="flex items-center gap-3">
          <span>ASCENT · v2.0</span>
          <span>·</span>
          <span>DISCIPLINE · JOURNAL · ANALYTICS</span>
        </div>
        <div className="flex items-center gap-3">
          <span>TICK #{pulseKey}</span>
          <span className="text-[#e5c992] flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-live" />
            ENGINE OK
          </span>
        </div>
      </footer>
    </div>
  );
}

