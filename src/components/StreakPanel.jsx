import React from "react";
import { Activity, AlertTriangle, Flame, TrendingDown, TrendingUp } from "lucide-react";
import { Panel } from "./panels.jsx";

export default function StreakPanel({ streakStats, hasTrades }) {
  return (
    <Panel
      title="FORM & MOMENTUM"
      icon={streakStats.currentType === "W" ? Flame : streakStats.currentType === "L" ? TrendingDown : Activity}
      accent={streakStats.currentType === "W" ? "emerald" : streakStats.currentType === "L" ? "rose" : "slate"}
      subtitle="STREAK · MOMENTUM · RECORDS"
    >
      {!hasTrades ? (
        <div className="p-6 text-center text-[10px] text-[#555]">
          <Activity className="w-4 h-4 mx-auto mb-1 opacity-40" />
          No trades yet. Log one to start tracking form.
        </div>
      ) : (
        <div className="p-3 space-y-3">
          <div className={`rounded border p-3 text-center ${
            streakStats.currentType === "W"
              ? "bg-[#e5c992]/8 border-[#e5c992]/40"
              : streakStats.currentType === "L"
              ? "bg-[#b87333]/10 border-[#b87333]/35"
              : "bg-[#141414] border-[#e5c992]/15"
          }`}>
            <div className="axm-eyebrow">Current streak</div>
            <div className={`axm-serif axm-tabular ${
              streakStats.currentType === "W" ? "text-[#e5c992]"
              : streakStats.currentType === "L" ? "text-[#b87333]"
              : "text-[#aaa]"
            }`} style={{
              fontSize: "36px",
              fontWeight: 400,
              lineHeight: 1,
              marginTop: "8px",
              letterSpacing: "-0.5px",
              textShadow: streakStats.currentType === "W" ? "0 0 12px rgba(229,201,146,0.25)" : "none"
            }}>
              {streakStats.currentStreak}{streakStats.currentType || ""}
            </div>
            <div style={{ fontSize: "10px", color: "var(--axm-text-faint)", marginTop: "6px", fontStyle: "italic" }}>
              {streakStats.currentType === "W" ? "on a winning run"
              : streakStats.currentType === "L" ? "consecutive losses"
              : "awaiting first trade"}
            </div>
          </div>

          {streakStats.currentType === "L" && streakStats.currentStreak >= 3 && (
            <div className="flex items-start gap-2 px-2 py-1.5 rounded bg-[#b87333]/10 border border-[#b87333]/25">
              <AlertTriangle className="w-3 h-3 text-[#b87333] mt-0.5 flex-shrink-0" />
              <div className="text-[10px] text-[#c78847] leading-snug">
                <span className="font-bold">Cold streak.</span> Size down, stick to A+ setups only.
              </div>
            </div>
          )}

          {streakStats.last10Count >= 3 && (
            <div>
              <div className="flex items-center justify-between text-[9px] tracking-widest mb-1">
                <span className="text-[#888]">FORM TREND</span>
                <span className={`flex items-center gap-0.5 font-bold ${
                  streakStats.trending > 5 ? "text-[#e5c992]"
                  : streakStats.trending < -5 ? "text-[#b87333]"
                  : "text-[#aaa]"
                }`}>
                  {streakStats.trending > 0 ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : streakStats.trending < 0 ? (
                    <TrendingDown className="w-3 h-3" />
                  ) : null}
                  {streakStats.trending > 0 ? "+" : ""}{streakStats.trending.toFixed(0)}PP
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-black/40 border border-[#e5c992]/10 rounded px-2 py-1.5">
                  <div className="text-[8px] text-[#888] tracking-widest">LAST 10</div>
                  <div className={`text-sm font-bold tabular-nums ${
                    streakStats.wrLast10 >= 50 ? "text-[#e5c992]" : "text-[#b87333]"
                  }`}>
                    {streakStats.wrLast10.toFixed(0)}%
                  </div>
                </div>
                <div className="bg-black/40 border border-[#e5c992]/10 rounded px-2 py-1.5">
                  <div className="text-[8px] text-[#888] tracking-widest">LAST 30</div>
                  <div className={`text-sm font-bold tabular-nums ${
                    streakStats.wrLast30 >= 50 ? "text-[#e5c992]" : "text-[#b87333]"
                  }`}>
                    {streakStats.wrLast30.toFixed(0)}%
                  </div>
                </div>
              </div>
              <div className="text-[9px] text-[#555] mt-1 italic leading-snug">
                {streakStats.trending > 10 ? "Recent form stronger than baseline — edge is working."
                : streakStats.trending < -10 ? "Recent form weaker than baseline — review recent losses."
                : "Recent form in line with baseline."}
              </div>
            </div>
          )}

          <div className="border-t border-[#e5c992]/10 pt-2 grid grid-cols-2 gap-2">
            <div className="text-center">
              <div className="text-[8px] text-[#888] tracking-widest">BEST RUN</div>
              <div className="text-sm font-bold text-[#e5c992] tabular-nums mt-0.5">{streakStats.bestWin}W</div>
            </div>
            <div className="text-center">
              <div className="text-[8px] text-[#888] tracking-widest">WORST RUN</div>
              <div className="text-sm font-bold text-[#b87333] tabular-nums mt-0.5">{streakStats.bestLoss}L</div>
            </div>
          </div>
        </div>
      )}
    </Panel>
  );
}
