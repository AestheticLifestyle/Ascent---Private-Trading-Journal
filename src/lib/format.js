// ──────────────────────────────────────────────────────────────
// PURE FORMATTERS & PARSERS
// No side effects, no React, no storage. Safe to import anywhere.
// ──────────────────────────────────────────────────────────────

export const fmt = (n, d = 2) =>
  n?.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

export const fmtPct = (n) => `${n >= 0 ? "+" : ""}${n.toFixed(2)}%`;

export const fmtMoney = (n) =>
  `${n < 0 ? "-" : ""}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

/* Human-friendly countdown for economic events.
   < 0 → "past"   < 60min → "42m"   < 24h → "3h 12m"   < 7d → "2d 4h"   else → "14 Nov" */
export const fmtCountdown = (targetMs, nowMs) => {
  const diff = targetMs - nowMs;
  if (diff < 0) return "past";
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  const leftoverMins = mins % 60;
  if (hours < 24) return leftoverMins > 0 ? `${hours}h ${leftoverMins}m` : `${hours}h`;
  const days = Math.floor(hours / 24);
  const leftoverHours = hours % 24;
  if (days < 7) return leftoverHours > 0 ? `${days}d ${leftoverHours}h` : `${days}d`;
  const d = new Date(targetMs);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

/* Compute which "session date" we're currently in, given a reset hour.
   If it's 2am and reset is 4am, we're still in YESTERDAY's session.
   If it's 5am and reset is 4am, we're in TODAY's session. */
export const currentSessionDate = (resetHour) => {
  const now = new Date();
  if (now.getHours() < resetHour) {
    now.setDate(now.getDate() - 1);
  }
  return now.toISOString().slice(0, 10);
};

/* CSV helpers — RFC 4180-ish. Quote fields containing commas, quotes, or
   newlines; escape internal quotes by doubling. */
export const csvEscape = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const parseCSV = (text) => {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else { inQuotes = false; }
      } else field += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ",") { row.push(field); field = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(field); field = "";
        if (row.length > 1 || row[0] !== "") rows.push(row);
        row = [];
      } else field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    if (row.length > 1 || row[0] !== "") rows.push(row);
  }
  return rows;
};
