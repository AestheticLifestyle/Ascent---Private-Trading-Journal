import React from "react";
import {
  ResponsiveContainer, ComposedChart, CartesianGrid, XAxis, YAxis,
  ReferenceLine, Tooltip, Bar, Cell,
} from "recharts";
import { BarChart3, Target, AlertTriangle } from "lucide-react";
import { Panel } from "./panels.jsx";
import { fmtMoney } from "../lib/format.js";

export default function DailyReviewPanel({
  dailyLossState,
  dailyTargetState,
  journalStats,
  calendarData,
}) {
  return (
    <Panel
      title="DAILY REVIEW"
      icon={BarChart3}
      accent={dailyLossState.breached ? "rose" : dailyLossState.todaysPnL > 0 ? "emerald" : "slate"}
      subtitle="TODAY · 28-DAY EQUITY CURVE"
    >
      <div className="px-4 py-4 md:px-5 md:pb-[18px] md:pt-5 border-b" style={{ borderColor: "var(--axm-hairline)" }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          <div>
            <div className="axm-eyebrow">Today P&L</div>
            <div className="axm-serif axm-tabular" style={{
              fontSize: "28px",
              lineHeight: 1,
              fontWeight: 400,
              marginTop: "8px",
              color: dailyLossState.todaysTradeCount === 0 ? "var(--axm-text-faint)"
                : dailyLossState.todaysPnL >= 0 ? "var(--axm-champagne)"
                : "var(--axm-copper)",
              textShadow: dailyLossState.todaysPnL >= 0 && dailyLossState.todaysTradeCount > 0 ? "0 0 12px rgba(229,201,146,0.25)" : "none"
            }}>
              {dailyLossState.todaysTradeCount > 0 ? (dailyLossState.todaysPnL >= 0 ? "+" : "") + fmtMoney(dailyLossState.todaysPnL) : "—"}
            </div>
            <div style={{ fontSize: "10px", color: "var(--axm-text-faint)", marginTop: "6px" }}>
              {dailyLossState.todaysTradeCount} trade{dailyLossState.todaysTradeCount !== 1 ? "s" : ""}
            </div>
          </div>

          <div>
            <div className="axm-eyebrow">Daily guardrails</div>
            <div style={{ marginTop: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: "9px", color: "var(--axm-text-faint)", letterSpacing: "2px" }}>TARGET</span>
                <span className="axm-serif axm-tabular axm-champagne" style={{ fontSize: "12px" }}>{fmtMoney(dailyTargetState.target)}</span>
              </div>
              <div className="axm-bar-track" style={{ height: "2px", marginTop: "4px", borderRadius: "1px", overflow: "hidden" }}>
                <div style={{
                  height: "100%",
                  width: `${dailyTargetState.pctProgress}%`,
                  background: dailyTargetState.hit ? "var(--axm-champagne)" : "rgba(229,201,146,0.55)",
                  boxShadow: dailyTargetState.hit ? "0 0 6px rgba(229,201,146,0.5)" : "none",
                  transition: "width 0.3s"
                }} />
              </div>
            </div>
            <div style={{ marginTop: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: "9px", color: "var(--axm-text-faint)", letterSpacing: "2px" }}>LIMIT</span>
                <span className="axm-serif axm-tabular" style={{ fontSize: "12px", color: "var(--axm-copper)" }}>{fmtMoney(dailyLossState.lossLimit)}</span>
              </div>
              <div className="axm-bar-track" style={{ height: "2px", marginTop: "4px", borderRadius: "1px", overflow: "hidden" }}>
                <div style={{
                  height: "100%",
                  width: `${dailyLossState.pctUsed}%`,
                  background: dailyLossState.breached ? "var(--axm-copper)"
                    : dailyLossState.pctUsed > 75 ? "#c89b4e"
                    : "#444",
                  transition: "width 0.3s"
                }} />
              </div>
            </div>
          </div>

          <div>
            <div className="axm-eyebrow">28D expectancy</div>
            <div className="axm-serif axm-tabular" style={{
              fontSize: "22px",
              lineHeight: 1,
              fontWeight: 400,
              marginTop: "8px",
              color: journalStats.recent.length === 0 ? "var(--axm-text-faint)"
                : journalStats.totalPnL / journalStats.recent.length >= 0 ? "var(--axm-champagne)"
                : "var(--axm-copper)"
            }}>
              {journalStats.recent.length > 0
                ? fmtMoney(journalStats.totalPnL / journalStats.recent.length)
                : "—"}
            </div>
            <div style={{ fontSize: "10px", color: "var(--axm-text-faint)", marginTop: "6px" }}>avg per trade</div>
          </div>

          <div>
            <div className="axm-eyebrow">Profit factor</div>
            <div className="axm-serif axm-tabular" style={{
              fontSize: "22px",
              lineHeight: 1,
              fontWeight: 400,
              marginTop: "8px",
              color: journalStats.profitFactor >= 1.5 ? "var(--axm-champagne)"
                : journalStats.profitFactor >= 1 ? "#c89b4e"
                : journalStats.profitFactor > 0 ? "var(--axm-copper)"
                : "var(--axm-text-faint)"
            }}>
              {journalStats.profitFactor > 0 ? journalStats.profitFactor.toFixed(2) : "—"}
            </div>
            <div style={{ fontSize: "10px", color: "var(--axm-text-faint)", marginTop: "6px", fontStyle: "italic" }}>
              {journalStats.profitFactor >= 1.5 ? "strong edge" : journalStats.profitFactor >= 1 ? "marginal" : journalStats.profitFactor > 0 ? "negative" : "no data"}
            </div>
          </div>
        </div>

        {dailyTargetState.hit && !dailyLossState.breached && (
          <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded bg-[#e5c992]/8 border border-[#e5c992]/40">
            <Target className="w-4 h-4 text-[#e5c992] flex-shrink-0" />
            <div className="text-[11px] text-[#e5c992] leading-snug">
              <span className="font-bold">Daily target hit.</span> Taking profit off the table is as disciplined as cutting losses. Consider closing shop.
            </div>
          </div>
        )}

        {dailyLossState.breached && (
          <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded bg-[#b87333]/10 border border-[#b87333]/35">
            <AlertTriangle className="w-4 h-4 text-[#b87333] flex-shrink-0" />
            <div className="text-[11px] text-[#c78847] leading-snug">
              <span className="font-bold">Daily loss limit hit.</span> Consider stepping away for the day — review tomorrow with fresh eyes.
            </div>
          </div>
        )}
      </div>

      {(() => {
        const firstDataIdx = calendarData.findIndex((d) => d.hasData);
        const tradingDaysCount = calendarData.filter((d) => d.hasData).length;
        let scopedData = calendarData;
        let isAutoScoped = false;
        if (firstDataIdx > 0 && tradingDaysCount < 14) {
          const padStart = Math.max(0, firstDataIdx - 2);
          scopedData = calendarData.slice(padStart);
          isAutoScoped = padStart > 0;
        }
        const scopedDays = scopedData.length;
        return (
          <div className="p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] text-[#888] tracking-widest">
                {isAutoScoped ? `${scopedDays}-DAY DAILY P&L` : "28-DAY DAILY P&L"}
              </span>
              <span className="text-[9px] text-[#555] tabular-nums">
                {tradingDaysCount} trading day{tradingDaysCount !== 1 ? "s" : ""}
                {isAutoScoped && <span className="text-[#e5c992]/60 ml-1">· auto-scoped</span>}
              </span>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={scopedData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="2 4" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="key"
                    tick={{ fill: "#64748b", fontSize: 9 }}
                    tickFormatter={(v) => v.slice(5)}
                    axisLine={{ stroke: "#1e293b" }} tickLine={false}
                    interval={scopedDays > 20 ? 4 : scopedDays > 10 ? 2 : 1}
                  />
                  <YAxis orientation="right" width={60}
                    tick={{ fill: "#64748b", fontSize: 10 }}
                    axisLine={{ stroke: "#1e293b" }} tickLine={false}
                    tickFormatter={(v) => v >= 1000 || v <= -1000 ? `${(v / 1000).toFixed(1)}k` : v.toFixed(0)}
                  />
                  <ReferenceLine y={0} stroke="#475569" />
                  <ReferenceLine y={dailyLossState.lossLimit} stroke="#b87333" strokeDasharray="3 3" strokeOpacity={0.5}
                    label={{ value: "LIMIT", fill: "#b87333", fontSize: 9, position: "insideTopRight" }}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload || !payload.length) return null;
                      const d = payload[0].payload;
                      return (
                        <div className="bg-black/95 border border-[#e5c992]/15 rounded-sm px-2 py-1.5 text-[10px] font-mono shadow-xl">
                          <div className="text-[#888] tracking-widest mb-1">{d.key}</div>
                          {d.hasData ? (
                            <>
                              <div className={`font-bold tabular-nums ${d.pnl >= 0 ? "text-[#e5c992]" : "text-[#b87333]"}`}>
                                {fmtMoney(d.pnl)}
                              </div>
                              <div className="text-[#aaa]">{d.trades.length} trade{d.trades.length !== 1 ? "s" : ""}</div>
                            </>
                          ) : (
                            <div className="text-[#555]">no trades</div>
                          )}
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="pnl" isAnimationActive={false} fill="#e5c992">
                    {scopedData.map((d, i) => (
                      <Cell
                        key={i}
                        fill={d.pnl >= 0 ? "#e5c992" : "#b87333"}
                        fillOpacity={d.hasData ? 0.9 : 0.12}
                        stroke={d.pnl >= 0 ? "#e5c992" : "#b87333"}
                        strokeOpacity={d.hasData ? 0.9 : 0.12}
                      />
                    ))}
                  </Bar>
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      })()}

      {(() => {
        const hasData = calendarData.filter((d) => d.hasData);
        if (hasData.length === 0) return null;
        const best = hasData.reduce((a, b) => (b.pnl > a.pnl ? b : a));
        const worst = hasData.reduce((a, b) => (b.pnl < a.pnl ? b : a));
        const avgDay = hasData.reduce((s, d) => s + d.pnl, 0) / hasData.length;
        return (
          <div className="grid grid-cols-3 divide-x divide-[#e5c992]/12 border-t border-[#e5c992]/12 bg-black/40">
            <div className="p-3 text-center">
              <div className="text-[9px] text-[#888] tracking-widest">BEST DAY</div>
              <div className="text-sm font-bold text-[#e5c992] tabular-nums mt-0.5">{fmtMoney(best.pnl)}</div>
              <div className="text-[9px] text-[#555] mt-0.5">{best.key.slice(5)}</div>
            </div>
            <div className="p-3 text-center">
              <div className="text-[9px] text-[#888] tracking-widest">AVG DAY</div>
              <div className={`text-sm font-bold tabular-nums mt-0.5 ${avgDay >= 0 ? "text-[#e5c992]" : "text-[#b87333]"}`}>
                {fmtMoney(avgDay)}
              </div>
              <div className="text-[9px] text-[#555] mt-0.5">across {hasData.length} days</div>
            </div>
            <div className="p-3 text-center">
              <div className="text-[9px] text-[#888] tracking-widest">WORST DAY</div>
              <div className="text-sm font-bold text-[#b87333] tabular-nums mt-0.5">{fmtMoney(worst.pnl)}</div>
              <div className="text-[9px] text-[#555] mt-0.5">{worst.key.slice(5)}</div>
            </div>
          </div>
        );
      })()}
    </Panel>
  );
}
