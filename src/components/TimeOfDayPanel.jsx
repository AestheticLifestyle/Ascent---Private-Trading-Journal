import React from "react";
import { Clock } from "lucide-react";
import { Panel } from "./panels.jsx";
import { fmtMoney } from "../lib/format.js";

export default function TimeOfDayPanel({ hourlyStats, hourlyInsight }) {
  return (
    <Panel
      title="TIME-OF-DAY P&L"
      icon={Clock}
      accent="slate"
      subtitle={`${hourlyStats.activeHours} ACTIVE HOURS · LOCAL TIME`}
    >
      {hourlyStats.activeHours === 0 ? (
        <div style={{ padding: "32px 16px", textAlign: "center" }}>
          <Clock style={{ width: "18px", height: "18px", margin: "0 auto 10px", color: "var(--axm-text-faint)", opacity: 0.4 }} />
          <div style={{ fontSize: "11px", color: "var(--axm-text-faint)", fontStyle: "italic" }}>
            No timed trades yet. Real-time logs appear here.
          </div>
        </div>
      ) : (
        <div style={{ padding: "16px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            {(() => {
              const active = hourlyStats.buckets.map((b) => b.count > 0);
              const visible = hourlyStats.buckets.filter((_, i) =>
                active[i] || active[i - 1] || active[i + 1]
              );
              return visible.map((b) => {
                const hasData = b.count > 0;
                const widthPct = hasData ? (Math.abs(b.pnl) / hourlyStats.maxAbs) * 100 : 0;
                const hourLabel = `${String(b.hour).padStart(2, "0")}:00`;
                const isPositive = b.pnl >= 0;
                return (
                  <div key={b.hour} style={{ display: "flex", alignItems: "center", gap: "10px", height: "22px" }}>
                    <span className="axm-tabular" style={{
                      fontSize: "10px",
                      letterSpacing: "1px",
                      width: "40px",
                      color: hasData ? "var(--axm-text-dim)" : "var(--axm-text-faint)",
                      opacity: hasData ? 1 : 0.3
                    }}>{hourLabel}</span>
                    <div style={{ flex: 1, display: "flex", alignItems: "center", height: "100%" }}>
                      <div style={{ flex: 1, height: "100%", display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                        {hasData && !isPositive && (
                          <div style={{
                            height: "3px",
                            width: `${widthPct}%`,
                            background: "var(--axm-copper)",
                            opacity: 0.85,
                            borderTopLeftRadius: "1px",
                            borderBottomLeftRadius: "1px",
                            boxShadow: "0 0 4px rgba(184,115,51,0.25)"
                          }} />
                        )}
                      </div>
                      <div style={{ width: "1px", height: "60%", background: "var(--axm-hairline)" }} />
                      <div style={{ flex: 1, height: "100%", display: "flex", justifyContent: "flex-start", alignItems: "center" }}>
                        {hasData && isPositive && (
                          <div style={{
                            height: "3px",
                            width: `${widthPct}%`,
                            background: "var(--axm-champagne)",
                            opacity: 0.85,
                            borderTopRightRadius: "1px",
                            borderBottomRightRadius: "1px",
                            boxShadow: "0 0 4px rgba(229,201,146,0.35)"
                          }} />
                        )}
                      </div>
                    </div>
                    <span className="axm-serif axm-tabular" style={{
                      fontSize: "11px",
                      width: "56px",
                      textAlign: "right",
                      color: !hasData ? "var(--axm-text-faint)"
                        : b.pnl >= 0 ? "var(--axm-champagne)" : "var(--axm-copper)",
                      opacity: !hasData ? 0.3 : 1
                    }}>
                      {hasData ? fmtMoney(b.pnl) : "—"}
                    </span>
                    <span className="axm-tabular" style={{
                      fontSize: "10px",
                      width: "28px",
                      textAlign: "right",
                      color: "var(--axm-text-faint)",
                      opacity: hasData ? 1 : 0
                    }}>
                      {hasData ? `${b.count}×` : ""}
                    </span>
                  </div>
                );
              });
            })()}
          </div>

          {hourlyInsight && hourlyInsight.best.hour !== hourlyInsight.worst.hour && (
            <div className="pt-2 border-t border-[#e5c992]/10 text-[9px] text-[#888] leading-snug italic">
              Best hour: <span className="text-[#e5c992] not-italic font-bold">
                {String(hourlyInsight.best.hour).padStart(2, "0")}:00
              </span> ({fmtMoney(hourlyInsight.best.pnl)}). Worst hour: <span className="text-[#b87333] not-italic font-bold">
                {String(hourlyInsight.worst.hour).padStart(2, "0")}:00
              </span> ({fmtMoney(hourlyInsight.worst.pnl)}). Consider if the losing hour is where impulse trades cluster.
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}
