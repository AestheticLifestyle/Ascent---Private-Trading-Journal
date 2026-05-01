// ──────────────────────────────────────────────────────────────
// HIGH-IMPACT MACRO EVENTS — MANUALLY CURATED
// Only red-folder (HIGH impact) events across major currencies.
// Times are in UTC; browser converts to local time automatically.
//
// CURRENCY CODES DISPLAYED IN UI: USD, EUR, GBP, JPY, AUD, CAD, NZD, CHF
//
// TIMEZONE CONVERSION CHEATSHEET 2026
// ─ US Eastern ─
//   DST active (UTC-4): 8 Mar → 1 Nov 2026
//   Standard (UTC-5):   rest of year
//   08:30 ET DST = 12:30 UTC  /  standard = 13:30 UTC
//   14:00 ET DST = 18:00 UTC  /  standard = 19:00 UTC
//
// ─ Europe (CET/CEST) ─
//   DST active (UTC+2): 29 Mar → 25 Oct 2026
//   Standard (UTC+1):   rest of year
//   ECB rate 14:15 CET: DST = 12:15 UTC / standard = 13:15 UTC
//   BoE rate 12:00 BST: DST = 11:00 UTC / standard = 12:00 UTC
//
// ─ Asia / Pacific ─
//   Tokyo (JST, UTC+9, no DST): 12:00 JST = 03:00 UTC
//   Sydney DST (AEDT, UTC+11): Oct–Apr
//   Sydney standard (AEST, UTC+10): Apr–Oct
//
// MAINTENANCE
// - Verify Fed/ECB/BoE etc. meeting dates against their official
//   published schedules ~1 week before each event. Dates here are
//   best-effort from known 2026 patterns and may need ±1-2 day
//   adjustment.
// - Earnings dates for mega-caps (NVDA, AAPL, MSFT, META, GOOGL,
//   AMZN, TSLA) change per quarter — add 3-4 weeks before each
//   reporting season. Not included by default.
// ──────────────────────────────────────────────────────────────

export const BIG_EVENTS = [

  /* ═════════════════════════════════════════════════════════════
     USD — UNITED STATES
     ═════════════════════════════════════════════════════════════ */

  /* Fed FOMC — rate decisions, 14:00 ET (source: federalreserve.gov) */
  { time: "2026-04-29T18:00:00Z", country: "USD", event: "FOMC Rate Decision", impact: "HIGH" },
  { time: "2026-04-29T18:30:00Z", country: "USD", event: "Powell Press Conference", impact: "HIGH" },
  { time: "2026-06-17T18:00:00Z", country: "USD", event: "FOMC Rate Decision", impact: "HIGH" },
  { time: "2026-06-17T18:30:00Z", country: "USD", event: "Powell Press Conference", impact: "HIGH" },
  { time: "2026-07-29T18:00:00Z", country: "USD", event: "FOMC Rate Decision", impact: "HIGH" },
  { time: "2026-07-29T18:30:00Z", country: "USD", event: "Powell Press Conference", impact: "HIGH" },
  { time: "2026-09-16T18:00:00Z", country: "USD", event: "FOMC Rate Decision", impact: "HIGH" },
  { time: "2026-09-16T18:30:00Z", country: "USD", event: "Powell Press Conference", impact: "HIGH" },
  { time: "2026-10-28T18:00:00Z", country: "USD", event: "FOMC Rate Decision", impact: "HIGH" },
  { time: "2026-10-28T18:30:00Z", country: "USD", event: "Powell Press Conference", impact: "HIGH" },
  { time: "2026-12-09T19:00:00Z", country: "USD", event: "FOMC Rate Decision", impact: "HIGH" },
  { time: "2026-12-09T19:30:00Z", country: "USD", event: "Powell Press Conference", impact: "HIGH" },

  /* FOMC Minutes — 3 weeks after each meeting, 14:00 ET */
  { time: "2026-05-20T18:00:00Z", country: "USD", event: "FOMC Minutes", impact: "HIGH" },
  { time: "2026-07-08T18:00:00Z", country: "USD", event: "FOMC Minutes", impact: "HIGH" },
  { time: "2026-08-19T18:00:00Z", country: "USD", event: "FOMC Minutes", impact: "HIGH" },
  { time: "2026-10-07T18:00:00Z", country: "USD", event: "FOMC Minutes", impact: "HIGH" },
  { time: "2026-11-18T19:00:00Z", country: "USD", event: "FOMC Minutes", impact: "HIGH" },
  { time: "2026-12-30T19:00:00Z", country: "USD", event: "FOMC Minutes", impact: "HIGH" },

  /* CPI — 08:30 ET */
  { time: "2026-05-12T12:30:00Z", country: "USD", event: "CPI (April)",      impact: "HIGH" },
  { time: "2026-06-10T12:30:00Z", country: "USD", event: "CPI (May)",        impact: "HIGH" },
  { time: "2026-07-14T12:30:00Z", country: "USD", event: "CPI (June)",       impact: "HIGH" },
  { time: "2026-08-12T12:30:00Z", country: "USD", event: "CPI (July)",       impact: "HIGH" },
  { time: "2026-09-10T12:30:00Z", country: "USD", event: "CPI (August)",     impact: "HIGH" },
  { time: "2026-10-14T12:30:00Z", country: "USD", event: "CPI (September)",  impact: "HIGH" },
  { time: "2026-11-12T13:30:00Z", country: "USD", event: "CPI (October)",    impact: "HIGH" },
  { time: "2026-12-10T13:30:00Z", country: "USD", event: "CPI (November)",   impact: "HIGH" },

  /* PPI — day after CPI, 08:30 ET */
  { time: "2026-05-13T12:30:00Z", country: "USD", event: "PPI (April)",      impact: "HIGH" },
  { time: "2026-06-11T12:30:00Z", country: "USD", event: "PPI (May)",        impact: "HIGH" },
  { time: "2026-07-15T12:30:00Z", country: "USD", event: "PPI (June)",       impact: "HIGH" },
  { time: "2026-08-13T12:30:00Z", country: "USD", event: "PPI (July)",       impact: "HIGH" },
  { time: "2026-09-11T12:30:00Z", country: "USD", event: "PPI (August)",     impact: "HIGH" },
  { time: "2026-10-15T12:30:00Z", country: "USD", event: "PPI (September)",  impact: "HIGH" },
  { time: "2026-11-13T13:30:00Z", country: "USD", event: "PPI (October)",    impact: "HIGH" },
  { time: "2026-12-11T13:30:00Z", country: "USD", event: "PPI (November)",   impact: "HIGH" },

  /* NFP — 1st Friday, 08:30 ET */
  { time: "2026-05-01T12:30:00Z", country: "USD", event: "Nonfarm Payrolls (April)",     impact: "HIGH" },
  { time: "2026-06-05T12:30:00Z", country: "USD", event: "Nonfarm Payrolls (May)",       impact: "HIGH" },
  { time: "2026-07-03T12:30:00Z", country: "USD", event: "Nonfarm Payrolls (June)",      impact: "HIGH" },
  { time: "2026-08-07T12:30:00Z", country: "USD", event: "Nonfarm Payrolls (July)",      impact: "HIGH" },
  { time: "2026-09-04T12:30:00Z", country: "USD", event: "Nonfarm Payrolls (August)",    impact: "HIGH" },
  { time: "2026-10-02T12:30:00Z", country: "USD", event: "Nonfarm Payrolls (September)", impact: "HIGH" },
  { time: "2026-11-06T13:30:00Z", country: "USD", event: "Nonfarm Payrolls (October)",   impact: "HIGH" },
  { time: "2026-12-04T13:30:00Z", country: "USD", event: "Nonfarm Payrolls (November)",  impact: "HIGH" },

  /* Core PCE — last Friday of month, 08:30 ET */
  { time: "2026-05-29T12:30:00Z", country: "USD", event: "Core PCE (April)",     impact: "HIGH" },
  { time: "2026-06-26T12:30:00Z", country: "USD", event: "Core PCE (May)",       impact: "HIGH" },
  { time: "2026-07-31T12:30:00Z", country: "USD", event: "Core PCE (June)",      impact: "HIGH" },
  { time: "2026-08-28T12:30:00Z", country: "USD", event: "Core PCE (July)",      impact: "HIGH" },
  { time: "2026-09-25T12:30:00Z", country: "USD", event: "Core PCE (August)",    impact: "HIGH" },
  { time: "2026-10-30T12:30:00Z", country: "USD", event: "Core PCE (September)", impact: "HIGH" },
  { time: "2026-11-25T13:30:00Z", country: "USD", event: "Core PCE (October)",   impact: "HIGH" },
  { time: "2026-12-23T13:30:00Z", country: "USD", event: "Core PCE (November)",  impact: "HIGH" },

  /* GDP — quarterly advance read, 08:30 ET */
  { time: "2026-04-29T12:30:00Z", country: "USD", event: "GDP Q1 2026 (advance)", impact: "HIGH" },
  { time: "2026-07-30T12:30:00Z", country: "USD", event: "GDP Q2 2026 (advance)", impact: "HIGH" },
  { time: "2026-10-29T12:30:00Z", country: "USD", event: "GDP Q3 2026 (advance)", impact: "HIGH" },

  /* Retail Sales — mid-month, 08:30 ET */
  { time: "2026-05-15T12:30:00Z", country: "USD", event: "Retail Sales (April)",      impact: "HIGH" },
  { time: "2026-06-16T12:30:00Z", country: "USD", event: "Retail Sales (May)",        impact: "HIGH" },
  { time: "2026-07-16T12:30:00Z", country: "USD", event: "Retail Sales (June)",       impact: "HIGH" },
  { time: "2026-08-14T12:30:00Z", country: "USD", event: "Retail Sales (July)",       impact: "HIGH" },
  { time: "2026-09-15T12:30:00Z", country: "USD", event: "Retail Sales (August)",     impact: "HIGH" },
  { time: "2026-10-16T12:30:00Z", country: "USD", event: "Retail Sales (September)",  impact: "HIGH" },
  { time: "2026-11-17T13:30:00Z", country: "USD", event: "Retail Sales (October)",    impact: "HIGH" },
  { time: "2026-12-16T13:30:00Z", country: "USD", event: "Retail Sales (November)",   impact: "HIGH" },

  /* ISM Manufacturing — 1st business day of month, 10:00 ET */
  { time: "2026-05-01T14:00:00Z", country: "USD", event: "ISM Manufacturing PMI",  impact: "HIGH" },
  { time: "2026-06-01T14:00:00Z", country: "USD", event: "ISM Manufacturing PMI",  impact: "HIGH" },
  { time: "2026-07-01T14:00:00Z", country: "USD", event: "ISM Manufacturing PMI",  impact: "HIGH" },
  { time: "2026-08-03T14:00:00Z", country: "USD", event: "ISM Manufacturing PMI",  impact: "HIGH" },
  { time: "2026-09-01T14:00:00Z", country: "USD", event: "ISM Manufacturing PMI",  impact: "HIGH" },
  { time: "2026-10-01T14:00:00Z", country: "USD", event: "ISM Manufacturing PMI",  impact: "HIGH" },
  { time: "2026-11-02T15:00:00Z", country: "USD", event: "ISM Manufacturing PMI",  impact: "HIGH" },
  { time: "2026-12-01T15:00:00Z", country: "USD", event: "ISM Manufacturing PMI",  impact: "HIGH" },

  /* Jackson Hole — Powell speech (late August, Friday) */
  { time: "2026-08-21T14:00:00Z", country: "USD", event: "Jackson Hole: Powell Speech", impact: "HIGH" },

  /* ═════════════════════════════════════════════════════════════
     EUR — EUROZONE (ECB)
     ═════════════════════════════════════════════════════════════ */

  /* ECB Rate Decisions — Thursday 14:15 CET (+ press conf 14:45)
     2026 published schedule (8 meetings). Remaining from Apr 24: */
  { time: "2026-04-30T12:15:00Z", country: "EUR", event: "ECB Rate Decision", impact: "HIGH" },
  { time: "2026-04-30T12:45:00Z", country: "EUR", event: "ECB Press Conference (Lagarde)", impact: "HIGH" },
  { time: "2026-06-11T12:15:00Z", country: "EUR", event: "ECB Rate Decision", impact: "HIGH" },
  { time: "2026-06-11T12:45:00Z", country: "EUR", event: "ECB Press Conference (Lagarde)", impact: "HIGH" },
  { time: "2026-07-23T12:15:00Z", country: "EUR", event: "ECB Rate Decision", impact: "HIGH" },
  { time: "2026-07-23T12:45:00Z", country: "EUR", event: "ECB Press Conference (Lagarde)", impact: "HIGH" },
  { time: "2026-09-10T12:15:00Z", country: "EUR", event: "ECB Rate Decision", impact: "HIGH" },
  { time: "2026-09-10T12:45:00Z", country: "EUR", event: "ECB Press Conference (Lagarde)", impact: "HIGH" },
  { time: "2026-10-29T13:15:00Z", country: "EUR", event: "ECB Rate Decision", impact: "HIGH" },
  { time: "2026-10-29T13:45:00Z", country: "EUR", event: "ECB Press Conference (Lagarde)", impact: "HIGH" },
  { time: "2026-12-17T13:15:00Z", country: "EUR", event: "ECB Rate Decision", impact: "HIGH" },
  { time: "2026-12-17T13:45:00Z", country: "EUR", event: "ECB Press Conference (Lagarde)", impact: "HIGH" },

  /* Eurozone CPI Flash — end of month, 11:00 CET (09:00 UTC DST / 10:00 UTC) */
  { time: "2026-04-30T09:00:00Z", country: "EUR", event: "CPI Flash (April)",     impact: "HIGH" },
  { time: "2026-06-02T09:00:00Z", country: "EUR", event: "CPI Flash (May)",       impact: "HIGH" },
  { time: "2026-07-01T09:00:00Z", country: "EUR", event: "CPI Flash (June)",      impact: "HIGH" },
  { time: "2026-07-31T09:00:00Z", country: "EUR", event: "CPI Flash (July)",      impact: "HIGH" },
  { time: "2026-09-01T09:00:00Z", country: "EUR", event: "CPI Flash (August)",    impact: "HIGH" },
  { time: "2026-10-01T09:00:00Z", country: "EUR", event: "CPI Flash (September)", impact: "HIGH" },
  { time: "2026-10-30T10:00:00Z", country: "EUR", event: "CPI Flash (October)",   impact: "HIGH" },
  { time: "2026-12-02T10:00:00Z", country: "EUR", event: "CPI Flash (November)",  impact: "HIGH" },

  /* German CPI Prelim — usually 2 days before EZ flash, 14:00 CET */
  { time: "2026-04-28T12:00:00Z", country: "EUR", event: "German CPI Prelim (April)",     impact: "HIGH" },
  { time: "2026-05-29T12:00:00Z", country: "EUR", event: "German CPI Prelim (May)",       impact: "HIGH" },
  { time: "2026-06-29T12:00:00Z", country: "EUR", event: "German CPI Prelim (June)",      impact: "HIGH" },
  { time: "2026-07-30T12:00:00Z", country: "EUR", event: "German CPI Prelim (July)",      impact: "HIGH" },
  { time: "2026-08-28T12:00:00Z", country: "EUR", event: "German CPI Prelim (August)",    impact: "HIGH" },
  { time: "2026-09-29T12:00:00Z", country: "EUR", event: "German CPI Prelim (September)", impact: "HIGH" },
  { time: "2026-10-29T13:00:00Z", country: "EUR", event: "German CPI Prelim (October)",   impact: "HIGH" },
  { time: "2026-11-30T13:00:00Z", country: "EUR", event: "German CPI Prelim (November)",  impact: "HIGH" },

  /* ═════════════════════════════════════════════════════════════
     GBP — UNITED KINGDOM (BoE)
     ═════════════════════════════════════════════════════════════ */

  /* BoE MPC Rate Decisions — Thursday 12:00 BST/GMT. 8 meetings/year.
     Remaining 2026 (best estimate from published pattern): */
  { time: "2026-05-07T11:00:00Z", country: "GBP", event: "BoE Rate Decision",   impact: "HIGH" },
  { time: "2026-06-18T11:00:00Z", country: "GBP", event: "BoE Rate Decision",   impact: "HIGH" },
  { time: "2026-08-06T11:00:00Z", country: "GBP", event: "BoE Rate Decision (with MPR)", impact: "HIGH" },
  { time: "2026-09-17T11:00:00Z", country: "GBP", event: "BoE Rate Decision",   impact: "HIGH" },
  { time: "2026-11-05T12:00:00Z", country: "GBP", event: "BoE Rate Decision (with MPR)", impact: "HIGH" },
  { time: "2026-12-17T12:00:00Z", country: "GBP", event: "BoE Rate Decision",   impact: "HIGH" },

  /* UK CPI — monthly, Wednesday mid-month, 07:00 GMT */
  { time: "2026-05-20T06:00:00Z", country: "GBP", event: "UK CPI (April)",     impact: "HIGH" },
  { time: "2026-06-17T06:00:00Z", country: "GBP", event: "UK CPI (May)",       impact: "HIGH" },
  { time: "2026-07-15T06:00:00Z", country: "GBP", event: "UK CPI (June)",      impact: "HIGH" },
  { time: "2026-08-19T06:00:00Z", country: "GBP", event: "UK CPI (July)",      impact: "HIGH" },
  { time: "2026-09-16T06:00:00Z", country: "GBP", event: "UK CPI (August)",    impact: "HIGH" },
  { time: "2026-10-21T06:00:00Z", country: "GBP", event: "UK CPI (September)", impact: "HIGH" },
  { time: "2026-11-18T07:00:00Z", country: "GBP", event: "UK CPI (October)",   impact: "HIGH" },
  { time: "2026-12-16T07:00:00Z", country: "GBP", event: "UK CPI (November)",  impact: "HIGH" },

  /* UK GDP monthly — ~6 weeks after month end, 07:00 GMT */
  { time: "2026-05-15T06:00:00Z", country: "GBP", event: "UK GDP m/m (March)",    impact: "HIGH" },
  { time: "2026-07-10T06:00:00Z", country: "GBP", event: "UK GDP m/m (May)",      impact: "HIGH" },
  { time: "2026-09-11T06:00:00Z", country: "GBP", event: "UK GDP m/m (July)",     impact: "HIGH" },
  { time: "2026-11-13T07:00:00Z", country: "GBP", event: "UK GDP m/m (September)", impact: "HIGH" },

  /* ═════════════════════════════════════════════════════════════
     JPY — JAPAN (BoJ)
     ═════════════════════════════════════════════════════════════ */

  /* BoJ Rate Decisions — "tentative" time, usually 11:00-12:00 JST (02:00-03:00 UTC).
     8 meetings/year. Remaining 2026: */
  { time: "2026-04-28T03:00:00Z", country: "JPY", event: "BoJ Policy Rate",         impact: "HIGH" },
  { time: "2026-04-28T03:00:00Z", country: "JPY", event: "BoJ Outlook Report",      impact: "HIGH" },
  { time: "2026-04-28T06:30:00Z", country: "JPY", event: "BoJ Press Conference",    impact: "HIGH" },
  { time: "2026-06-17T03:00:00Z", country: "JPY", event: "BoJ Policy Rate",         impact: "HIGH" },
  { time: "2026-06-17T06:30:00Z", country: "JPY", event: "BoJ Press Conference",    impact: "HIGH" },
  { time: "2026-07-31T03:00:00Z", country: "JPY", event: "BoJ Policy Rate",         impact: "HIGH" },
  { time: "2026-07-31T03:00:00Z", country: "JPY", event: "BoJ Outlook Report",      impact: "HIGH" },
  { time: "2026-07-31T06:30:00Z", country: "JPY", event: "BoJ Press Conference",    impact: "HIGH" },
  { time: "2026-09-18T03:00:00Z", country: "JPY", event: "BoJ Policy Rate",         impact: "HIGH" },
  { time: "2026-09-18T06:30:00Z", country: "JPY", event: "BoJ Press Conference",    impact: "HIGH" },
  { time: "2026-10-30T03:00:00Z", country: "JPY", event: "BoJ Policy Rate",         impact: "HIGH" },
  { time: "2026-10-30T03:00:00Z", country: "JPY", event: "BoJ Outlook Report",      impact: "HIGH" },
  { time: "2026-10-30T06:30:00Z", country: "JPY", event: "BoJ Press Conference",    impact: "HIGH" },
  { time: "2026-12-18T03:00:00Z", country: "JPY", event: "BoJ Policy Rate",         impact: "HIGH" },
  { time: "2026-12-18T06:30:00Z", country: "JPY", event: "BoJ Press Conference",    impact: "HIGH" },

  /* ═════════════════════════════════════════════════════════════
     AUD — AUSTRALIA (RBA)
     ═════════════════════════════════════════════════════════════ */

  /* RBA Rate Decisions — 14:30 Sydney time, 8 meetings/year.
     AEDT (UTC+11) until April, AEST (UTC+10) Apr-Oct, AEDT from Oct 4. */
  { time: "2026-05-20T04:30:00Z", country: "AUD", event: "RBA Rate Decision",  impact: "HIGH" },
  { time: "2026-07-08T04:30:00Z", country: "AUD", event: "RBA Rate Decision",  impact: "HIGH" },
  { time: "2026-08-19T04:30:00Z", country: "AUD", event: "RBA Rate Decision",  impact: "HIGH" },
  { time: "2026-09-30T04:30:00Z", country: "AUD", event: "RBA Rate Decision",  impact: "HIGH" },
  { time: "2026-11-04T03:30:00Z", country: "AUD", event: "RBA Rate Decision",  impact: "HIGH" },
  { time: "2026-12-09T03:30:00Z", country: "AUD", event: "RBA Rate Decision",  impact: "HIGH" },

  /* AU CPI — QUARTERLY release (Wed 11:30 Sydney) — major AUD mover */
  { time: "2026-04-29T01:30:00Z", country: "AUD", event: "CPI q/q (Q1 2026)",    impact: "HIGH" },
  { time: "2026-07-29T01:30:00Z", country: "AUD", event: "CPI q/q (Q2 2026)",    impact: "HIGH" },
  { time: "2026-10-28T00:30:00Z", country: "AUD", event: "CPI q/q (Q3 2026)",    impact: "HIGH" },

  /* AU Employment Change — monthly, Thursday 11:30 Sydney */
  { time: "2026-05-14T01:30:00Z", country: "AUD", event: "Employment Change (April)",     impact: "HIGH" },
  { time: "2026-06-18T01:30:00Z", country: "AUD", event: "Employment Change (May)",       impact: "HIGH" },
  { time: "2026-07-16T01:30:00Z", country: "AUD", event: "Employment Change (June)",      impact: "HIGH" },
  { time: "2026-08-13T01:30:00Z", country: "AUD", event: "Employment Change (July)",      impact: "HIGH" },
  { time: "2026-09-17T01:30:00Z", country: "AUD", event: "Employment Change (August)",    impact: "HIGH" },
  { time: "2026-10-15T00:30:00Z", country: "AUD", event: "Employment Change (September)", impact: "HIGH" },
  { time: "2026-11-19T00:30:00Z", country: "AUD", event: "Employment Change (October)",   impact: "HIGH" },
  { time: "2026-12-17T00:30:00Z", country: "AUD", event: "Employment Change (November)",  impact: "HIGH" },

  /* ═════════════════════════════════════════════════════════════
     CAD — CANADA (BoC)
     ═════════════════════════════════════════════════════════════ */

  /* BoC Rate Decisions — Wednesday 09:45 ET (13:45 UTC DST / 14:45 UTC). Press 10:30 ET. */
  { time: "2026-04-29T13:45:00Z", country: "CAD", event: "BoC Rate Decision",   impact: "HIGH" },
  { time: "2026-04-29T14:30:00Z", country: "CAD", event: "BoC Press Conference", impact: "HIGH" },
  { time: "2026-06-03T13:45:00Z", country: "CAD", event: "BoC Rate Decision",   impact: "HIGH" },
  { time: "2026-07-29T13:45:00Z", country: "CAD", event: "BoC Rate Decision",   impact: "HIGH" },
  { time: "2026-07-29T14:30:00Z", country: "CAD", event: "BoC Press Conference", impact: "HIGH" },
  { time: "2026-09-09T13:45:00Z", country: "CAD", event: "BoC Rate Decision",   impact: "HIGH" },
  { time: "2026-10-28T13:45:00Z", country: "CAD", event: "BoC Rate Decision",   impact: "HIGH" },
  { time: "2026-10-28T14:30:00Z", country: "CAD", event: "BoC Press Conference", impact: "HIGH" },
  { time: "2026-12-09T14:45:00Z", country: "CAD", event: "BoC Rate Decision",   impact: "HIGH" },

  /* Canada CPI — monthly, ~3rd week, 08:30 ET */
  { time: "2026-05-19T12:30:00Z", country: "CAD", event: "Canada CPI (April)",     impact: "HIGH" },
  { time: "2026-06-23T12:30:00Z", country: "CAD", event: "Canada CPI (May)",       impact: "HIGH" },
  { time: "2026-07-21T12:30:00Z", country: "CAD", event: "Canada CPI (June)",      impact: "HIGH" },
  { time: "2026-08-18T12:30:00Z", country: "CAD", event: "Canada CPI (July)",      impact: "HIGH" },
  { time: "2026-09-15T12:30:00Z", country: "CAD", event: "Canada CPI (August)",    impact: "HIGH" },
  { time: "2026-10-20T12:30:00Z", country: "CAD", event: "Canada CPI (September)", impact: "HIGH" },
  { time: "2026-11-17T13:30:00Z", country: "CAD", event: "Canada CPI (October)",   impact: "HIGH" },
  { time: "2026-12-15T13:30:00Z", country: "CAD", event: "Canada CPI (November)",  impact: "HIGH" },

  /* Canada Employment — monthly, 1st Friday, 08:30 ET */
  { time: "2026-05-08T12:30:00Z", country: "CAD", event: "Canada Employment Change (April)",     impact: "HIGH" },
  { time: "2026-06-05T12:30:00Z", country: "CAD", event: "Canada Employment Change (May)",       impact: "HIGH" },
  { time: "2026-07-10T12:30:00Z", country: "CAD", event: "Canada Employment Change (June)",      impact: "HIGH" },
  { time: "2026-08-07T12:30:00Z", country: "CAD", event: "Canada Employment Change (July)",      impact: "HIGH" },
  { time: "2026-09-04T12:30:00Z", country: "CAD", event: "Canada Employment Change (August)",    impact: "HIGH" },
  { time: "2026-10-09T12:30:00Z", country: "CAD", event: "Canada Employment Change (September)", impact: "HIGH" },
  { time: "2026-11-06T13:30:00Z", country: "CAD", event: "Canada Employment Change (October)",   impact: "HIGH" },
  { time: "2026-12-04T13:30:00Z", country: "CAD", event: "Canada Employment Change (November)",  impact: "HIGH" },

  /* ═════════════════════════════════════════════════════════════
     NZD — NEW ZEALAND (RBNZ)
     ═════════════════════════════════════════════════════════════ */

  /* RBNZ OCR — Wednesday 14:00 NZ time (NZST UTC+12, NZDT UTC+13 Sept-Apr).
     7 meetings/year. Remaining 2026: */
  { time: "2026-05-27T02:00:00Z", country: "NZD", event: "RBNZ OCR Decision",  impact: "HIGH" },
  { time: "2026-07-08T02:00:00Z", country: "NZD", event: "RBNZ OCR Decision",  impact: "HIGH" },
  { time: "2026-08-19T02:00:00Z", country: "NZD", event: "RBNZ OCR Decision",  impact: "HIGH" },
  { time: "2026-10-07T01:00:00Z", country: "NZD", event: "RBNZ OCR Decision",  impact: "HIGH" },
  { time: "2026-11-25T01:00:00Z", country: "NZD", event: "RBNZ OCR Decision",  impact: "HIGH" },

  /* NZ CPI — QUARTERLY, 22:45 UTC prev day (effectively 10:45 NZ time next day) */
  { time: "2026-07-16T22:45:00Z", country: "NZD", event: "CPI q/q (Q2 2026)",    impact: "HIGH" },
  { time: "2026-10-15T21:45:00Z", country: "NZD", event: "CPI q/q (Q3 2026)",    impact: "HIGH" },

  /* ═════════════════════════════════════════════════════════════
     CHF — SWITZERLAND (SNB)
     ═════════════════════════════════════════════════════════════ */

  /* SNB Policy — quarterly, Thursday 09:30 CET (07:30 UTC DST / 08:30 UTC) */
  { time: "2026-06-18T07:30:00Z", country: "CHF", event: "SNB Policy Rate",     impact: "HIGH" },
  { time: "2026-09-24T07:30:00Z", country: "CHF", event: "SNB Policy Rate",     impact: "HIGH" },
  { time: "2026-12-10T08:30:00Z", country: "CHF", event: "SNB Policy Rate",     impact: "HIGH" },

];
