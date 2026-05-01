import React from "react";
import { Zap } from "lucide-react";
import { fmtMoney } from "../lib/format.js";

// Editorial hero section: current equity + today's P&L + session status.
// Pure display — all values come from derived state in the parent.
export default function Hero({
  currentBalance,
  journalStats,
  dailyLossState,
  dailyTargetState,
}) {
  return (
    <section
      className="relative px-4 py-6 md:px-8 md:pt-10 md:pb-6 border-b"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderColor: "var(--axm-hairline)",
      }}
    >
      {/* Darkening overlay so hero text stays readable over the photo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.85) 100%)",
        }}
      />
      <div className="relative grid gap-6 md:gap-8 items-stretch md:[grid-template-columns:1.6fr_1px_1fr_1px_1fr]">

        {/* Current Equity — the hero */}
        <div>
          <div className="axm-eyebrow">Current equity</div>
          <div className="axm-serif axm-champagne axm-tabular text-[40px] md:text-[56px]" style={{
            lineHeight: 1, fontWeight: 400, marginTop: "10px", letterSpacing: "-1px",
          }}>
            {fmtMoney(currentBalance)}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginTop: "12px" }}>
            <span className="axm-tabular" style={{
              fontSize: "13px",
              color: journalStats.totalPnL >= 0 ? "var(--axm-champagne)" : "var(--axm-copper)",
            }}>
              {journalStats.totalPnL >= 0 ? "+" : ""}{fmtMoney(journalStats.totalPnL)}
            </span>
            <span style={{ color: "var(--axm-text-faint)", fontSize: "12px" }}>·</span>
            <span className="axm-tabular" style={{
              fontSize: "13px",
              color: journalStats.pnlPct >= 0 ? "var(--axm-champagne)" : "var(--axm-copper)",
            }}>
              {journalStats.pnlPct >= 0 ? "+" : ""}{journalStats.pnlPct.toFixed(2)}% over 30 days
            </span>
          </div>
        </div>

        {/* Divider — hidden on mobile (sections stack vertically instead) */}
        <div className="axm-hairline-v hidden md:block" />

        {/* Today */}
        <div>
          <div className="axm-eyebrow">Today</div>
          {dailyLossState.todaysTradeCount > 0 ? (
            <div className="axm-serif axm-tabular" style={{
              fontSize: "30px", lineHeight: 1, fontWeight: 400, marginTop: "10px",
              color: dailyLossState.todaysPnL >= 0 ? "var(--axm-champagne)" : "var(--axm-copper)",
              textShadow: dailyLossState.todaysPnL >= 0 ? "0 0 12px rgba(229,201,146,0.25)" : "none",
            }}>
              {(dailyLossState.todaysPnL >= 0 ? "+" : "") + fmtMoney(dailyLossState.todaysPnL)}
            </div>
          ) : (
            <div style={{ marginTop: "10px", display: "flex", alignItems: "center", gap: "8px", color: "var(--axm-text-faint)" }}>
              <Zap style={{ width: "14px", height: "14px", opacity: 0.5 }} />
              <span className="axm-serif" style={{ fontSize: "16px", fontWeight: 400, lineHeight: 1 }}>
                No trades yet
              </span>
            </div>
          )}
          <div style={{ display: "flex", gap: "12px", marginTop: "14px" }}>
            <div>
              <div className="axm-eyebrow">Win rate</div>
              <div className="axm-serif axm-tabular" style={{ fontSize: "17px", color: "var(--axm-text)", fontWeight: 400, marginTop: "4px" }}>
                {journalStats.recent.length > 0 ? `${journalStats.winRate.toFixed(0)}%` : "—"}
              </div>
            </div>
            <div className="axm-hairline-v" style={{ height: "32px" }} />
            <div>
              <div className="axm-eyebrow">R total</div>
              <div className="axm-serif axm-tabular" style={{ fontSize: "17px", color: "var(--axm-text)", fontWeight: 400, marginTop: "4px" }}>
                {journalStats.totalR >= 0 ? "+" : ""}{journalStats.totalR.toFixed(2)}R
              </div>
            </div>
            {journalStats.streak > 0 && (
              <>
                <div className="axm-hairline-v" style={{ height: "32px" }} />
                <div>
                  <div className="axm-eyebrow">Streak</div>
                  <div className="axm-serif axm-tabular" style={{
                    fontSize: "17px", fontWeight: 400, marginTop: "4px",
                    color: journalStats.streakType === "W" ? "var(--axm-champagne)" : "var(--axm-copper)",
                  }}>
                    {journalStats.streak}{journalStats.streakType}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Divider — hidden on mobile */}
        <div className="axm-hairline-v hidden md:block" />

        {/* Status banners / Session info */}
        <div>
          <div className="axm-eyebrow">Session</div>
          {dailyLossState.breached ? (
            <div style={{ marginTop: "10px" }}>
              <div className="axm-serif" style={{ fontSize: "17px", color: "var(--axm-copper)", fontWeight: 400, lineHeight: 1.2 }}>
                Daily loss limit hit
              </div>
              <div style={{ fontSize: "11px", color: "var(--axm-text-faint)", marginTop: "6px", lineHeight: 1.5 }}>
                Consider stepping away. Review tomorrow with fresh eyes.
              </div>
            </div>
          ) : dailyTargetState.hit ? (
            <div style={{ marginTop: "10px" }}>
              <div className="axm-serif axm-champagne" style={{ fontSize: "17px", fontWeight: 400, lineHeight: 1.2 }}>
                Daily target met
              </div>
              <div style={{ fontSize: "11px", color: "var(--axm-text-faint)", marginTop: "6px", lineHeight: 1.5 }}>
                Taking profit off the table is discipline. Consider closing shop.
              </div>
            </div>
          ) : (
            <div style={{ marginTop: "10px" }}>
              <div className="axm-serif" style={{ fontSize: "17px", color: "var(--axm-text)", fontWeight: 400, lineHeight: 1.2 }}>
                In play
              </div>
              <div style={{ fontSize: "11px", color: "var(--axm-text-faint)", marginTop: "6px", lineHeight: 1.5 }}>
                {dailyLossState.todaysTradeCount} {dailyLossState.todaysTradeCount === 1 ? "trade" : "trades"} logged today · {Math.max(0, 100 - dailyLossState.pctUsed).toFixed(0)}% of loss buffer remaining
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Ornament divider under hero */}
      <div className="relative axm-ornament" style={{ marginTop: "36px" }}>◆</div>
    </section>
  );
}
