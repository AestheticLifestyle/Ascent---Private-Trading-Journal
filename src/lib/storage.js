// ──────────────────────────────────────────────────────────────
// LOCALSTORAGE HELPERS
// One save/load pair per key. Save failures surface via toast so
// the user knows to export a backup if the browser is out of room.
// Load failures silently fall back to defaults.
// ──────────────────────────────────────────────────────────────

import { toast } from "./toast.js";
import {
  JOURNAL_KEY,
  LEDGER_KEY,
  STARTING_BALANCE_KEY,
  CHECKLIST_KEY,
  CHECKLIST_ITEMS_KEY,
  CHECKLIST_LAST_RESET_KEY,
  MISTAKE_TAGS_KEY,
  DAILY_LOSS_KEY,
  DAILY_TARGET_KEY,
  MONTHLY_TARGET_KEY,
  RESET_HOUR_KEY,
  JOURNAL_ENTRIES_KEY,
  SEED_CHECKLIST,
  SEED_MISTAKE_TAGS,
} from "./constants.js";

// Common cause: browser's localStorage quota is full, or private-browsing
// restrictions block writes.
const warnSaveFailed = (label, err) => {
  console.warn(`${label} save failed:`, err);
  toast.error(
    `${label} couldn't be saved to this browser.\nYour storage may be full or blocked. Export a backup before closing the tab.`
  );
};

export const saveJournal = (trades) => {
  try { localStorage.setItem(JOURNAL_KEY, JSON.stringify(trades)); }
  catch (e) { warnSaveFailed("Trade log", e); }
};

export const loadJournal = () => {
  try {
    const raw = localStorage.getItem(JOURNAL_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
};

export const saveLedger = (ledger) => {
  try { localStorage.setItem(LEDGER_KEY, JSON.stringify(ledger)); }
  catch (e) { warnSaveFailed("Ledger", e); }
};

export const loadLedger = () => {
  try {
    const raw = localStorage.getItem(LEDGER_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
};

export const saveStartingBalance = (v) => {
  try { localStorage.setItem(STARTING_BALANCE_KEY, String(v)); }
  catch (e) { warnSaveFailed("Starting balance", e); }
};

export const loadStartingBalance = () => {
  try {
    const raw = localStorage.getItem(STARTING_BALANCE_KEY);
    return raw ? parseFloat(raw) : 50000;
  } catch (e) { return 50000; }
};

// Checklist state is a map of itemId -> boolean. Resets per session, not
// per trade — user ticks it once at the start of their session.
export const saveChecklist = (state) => {
  try { localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state)); }
  catch (e) { warnSaveFailed("Checklist", e); }
};

export const loadChecklist = () => {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
};

export const saveChecklistItems = (items) => {
  try { localStorage.setItem(CHECKLIST_ITEMS_KEY, JSON.stringify(items)); }
  catch (e) { warnSaveFailed("Checklist items", e); }
};

export const loadChecklistItems = () => {
  try {
    const raw = localStorage.getItem(CHECKLIST_ITEMS_KEY);
    return raw ? JSON.parse(raw) : SEED_CHECKLIST;
  } catch (e) { return SEED_CHECKLIST; }
};

export const saveMistakeTags = (tags) => {
  try { localStorage.setItem(MISTAKE_TAGS_KEY, JSON.stringify(tags)); }
  catch (e) { warnSaveFailed("Mistake tags", e); }
};

export const loadMistakeTags = () => {
  try {
    const raw = localStorage.getItem(MISTAKE_TAGS_KEY);
    return raw ? JSON.parse(raw) : SEED_MISTAKE_TAGS;
  } catch (e) { return SEED_MISTAKE_TAGS; }
};

export const saveMaxDailyLossPct = (v) => {
  try { localStorage.setItem(DAILY_LOSS_KEY, String(v)); }
  catch (e) { warnSaveFailed("Daily loss limit", e); }
};
export const loadMaxDailyLossPct = () => {
  try {
    const raw = localStorage.getItem(DAILY_LOSS_KEY);
    return raw ? parseFloat(raw) : 2.0;
  } catch (e) { return 2.0; }
};

export const saveDailyTargetPct = (v) => {
  try { localStorage.setItem(DAILY_TARGET_KEY, String(v)); }
  catch (e) { warnSaveFailed("Daily target", e); }
};
export const loadDailyTargetPct = () => {
  try {
    const raw = localStorage.getItem(DAILY_TARGET_KEY);
    return raw ? parseFloat(raw) : 3.0;
  } catch (e) { return 3.0; }
};

export const saveMonthlyTargetPct = (v) => {
  try { localStorage.setItem(MONTHLY_TARGET_KEY, String(v)); }
  catch (e) { warnSaveFailed("Monthly target", e); }
};
export const loadMonthlyTargetPct = () => {
  try {
    const raw = localStorage.getItem(MONTHLY_TARGET_KEY);
    return raw ? parseFloat(raw) : 10.0;
  } catch (e) { return 10.0; }
};

// Journal entries are keyed by YYYY-MM-DD so one entry per day. Each entry
// has { good, bad, focus, ts }. Stored as an object for O(1) lookup by date.
export const saveJournalEntries = (entries) => {
  try { localStorage.setItem(JOURNAL_ENTRIES_KEY, JSON.stringify(entries)); }
  catch (e) { warnSaveFailed("Journal entry", e); }
};
export const loadJournalEntries = () => {
  try {
    const raw = localStorage.getItem(JOURNAL_ENTRIES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
};

export const saveResetHour = (v) => {
  try { localStorage.setItem(RESET_HOUR_KEY, String(v)); }
  catch (e) { warnSaveFailed("Reset hour", e); }
};
export const loadResetHour = () => {
  try {
    const raw = localStorage.getItem(RESET_HOUR_KEY);
    return raw ? parseInt(raw, 10) : 4;
  } catch (e) { return 4; }
};

export const saveLastResetDate = (dateStr) => {
  try { localStorage.setItem(CHECKLIST_LAST_RESET_KEY, dateStr); } catch (e) {}
};
export const loadLastResetDate = () => {
  try { return localStorage.getItem(CHECKLIST_LAST_RESET_KEY) || ""; }
  catch (e) { return ""; }
};
