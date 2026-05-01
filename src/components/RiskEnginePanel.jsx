import React from "react";
import { Shield, Target } from "lucide-react";
import { Panel } from "./panels.jsx";
import { fmtMoney } from "../lib/format.js";
import { CFD_SPECS } from "../lib/constants.js";

export default function RiskEnginePanel({
  riskPct,
  setRiskPct,
  riskCalc,
  maxDailyLossPct,
  setMaxDailyLossPct,
  dailyTargetPct,
  setDailyTargetPct,
  currentBalance,
  sizerSymbol,
  setSizerSymbol,
  sizerStopPoints,
  setSizerStopPoints,
  sizerTargetPct,
  setSizerTargetPct,
}) {
  return (
    <Panel title="RISK ENGINE" icon={Shield} accent="slate" subtitle="VANTAGE CFD SIZER">
      <div className="p-3 space-y-3">
        <div>
          <div className="flex items-center justify-between">
            <label className="text-[9px] text-[#888] tracking-widest">RISK PER TRADE</label>
            <span className="text-[11px] text-[#e5c992] tabular-nums font-semibold">
              {riskPct.toFixed(2)}% = {fmtMoney(riskCalc.riskDollar)}
            </span>
          </div>
          <input type="range" min="0.1" max="5" step="0.1" value={riskPct}
            onChange={(e) => setRiskPct(Number(e.target.value))}
            className="w-full mt-1.5 axm-range" />
          <div className="flex justify-between text-[9px] text-[#555] mt-0.5">
            <span>0.1%</span><span>CONSERVATIVE</span><span>AGGRESSIVE</span><span>5%</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-[9px] text-[#888] tracking-widest">MAX DAILY LOSS</label>
            <span className="text-[11px] text-[#b87333] tabular-nums font-semibold">{maxDailyLossPct.toFixed(1)}%</span>
          </div>
          <input type="range" min="0.5" max="10" step="0.5" value={maxDailyLossPct}
            onChange={(e) => setMaxDailyLossPct(Number(e.target.value))}
            className="w-full mt-1.5 axm-range-copper" />
          <div className="flex justify-between text-[9px] text-[#555] mt-0.5">
            <span>0.5%</span><span>= {fmtMoney(Math.abs(currentBalance * (maxDailyLossPct / 100)))}</span><span>10%</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-[9px] text-[#888] tracking-widest">DAILY PROFIT TARGET</label>
            <span className="text-[11px] text-[#e5c992] tabular-nums font-semibold">{dailyTargetPct.toFixed(1)}%</span>
          </div>
          <input type="range" min="0.5" max="10" step="0.5" value={dailyTargetPct}
            onChange={(e) => setDailyTargetPct(Number(e.target.value))}
            className="w-full mt-1.5 axm-range" />
          <div className="flex justify-between text-[9px] text-[#555] mt-0.5">
            <span>0.5%</span><span>= {fmtMoney(currentBalance * (dailyTargetPct / 100))}</span><span>10%</span>
          </div>
        </div>

        <div className="border-t border-[#e5c992]/10 pt-3 space-y-2">
          <div className="flex items-center gap-1 text-[10px] text-[#aaa] tracking-widest font-bold">
            <Target className="w-3 h-3" />
            POSITION SIZER
          </div>

          <div>
            <label className="text-[8px] text-[#888] tracking-widest">SYMBOL</label>
            <select value={sizerSymbol} onChange={(e) => setSizerSymbol(e.target.value)}
              className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50">
              {Object.entries(CFD_SPECS).map(([key, spec]) => (
                <option key={key} value={key}>{spec.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[8px] text-[#888] tracking-widest">STOP DISTANCE (POINTS)</label>
            <input type="number" value={sizerStopPoints}
              onChange={(e) => setSizerStopPoints(e.target.value)}
              placeholder="25" step="0.1" min="0"
              className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50" />
          </div>

          <div className={`rounded border p-2.5 ${
            riskCalc.showMinForced
              ? "bg-[#c89b4e]/10 border-[#c89b4e]/35"
              : riskCalc.lotSize > 0
              ? "bg-[#e5c992]/8 border-[#e5c992]/40"
              : "bg-[#141414] border-[#e5c992]/15"
          }`}>
            <div className="flex items-baseline justify-between">
              <span className="text-[9px] text-[#888] tracking-widest">LOT SIZE</span>
              <span className="text-[10px] text-[#888]">
                min {riskCalc.spec.minLot} · step {riskCalc.spec.lotStep}
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-0.5">
              <span className={`axm-serif axm-tabular ${
                riskCalc.showMinForced ? "text-[#c89b4e]"
                : riskCalc.lotSize > 0 ? "text-[#e5c992]"
                : "text-[#888]"
              }`} style={{
                fontSize: "26px", fontWeight: 400, letterSpacing: "-0.5px",
                textShadow: riskCalc.lotSize > 0 && !riskCalc.showMinForced ? "0 0 10px rgba(229,201,146,0.2)" : "none"
              }}>
                {riskCalc.lotSize > 0 ? riskCalc.lotSize.toFixed(2) : "—"}
              </span>
              {riskCalc.stopPoints > 0 && (
                <span className="text-[10px] text-[#888] tabular-nums">
                  ideal: {riskCalc.rawLotSize.toFixed(3)}
                </span>
              )}
            </div>

            {riskCalc.lotSize > 0 && riskCalc.stopPoints > 0 && (
              <div className="mt-2 pt-2 border-t border-[#e5c992]/10">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-[#888] tracking-widest">ACTUAL RISK</span>
                  <div className="text-right">
                    <span className={`text-sm font-bold tabular-nums ${
                      riskCalc.showMinForced ? "text-[#c89b4e]" : "text-[#e8e8e8]"
                    }`}>
                      {fmtMoney(riskCalc.actualDollarRisk)}
                    </span>
                    <span className={`ml-1.5 text-[10px] tabular-nums ${
                      riskCalc.showMinForced ? "text-[#c89b4e]" : "text-[#888]"
                    }`}>
                      = {riskCalc.actualRiskPct.toFixed(2)}%
                    </span>
                  </div>
                </div>
                <div className="text-[9px] text-[#888] mt-0.5">
                  {riskCalc.stopPoints} pts × ${riskCalc.spec.dollarPerPointPerLot.toFixed(2)}/pt × {riskCalc.lotSize} lots
                </div>
              </div>
            )}

            {riskCalc.showMinForced && (
              <div className="mt-2 text-[9px] text-[#c89b4e] leading-snug">
                <span className="font-bold">Forced minimum lot.</span> Your {riskPct.toFixed(1)}% target was {fmtMoney(riskCalc.idealRiskDollar)}, but min lot on {riskCalc.spec.label.split(" ·")[0]} costs {fmtMoney(riskCalc.actualDollarRisk)}. You'd actually be risking <span className="font-bold">{riskCalc.actualRiskPct.toFixed(2)}%</span> — that's {riskCalc.riskPctDelta > 0 ? "+" : ""}{riskCalc.riskPctDelta.toFixed(2)}pp over your plan. Tighten your stop, raise risk %, or skip this trade.
              </div>
            )}
          </div>

          <div className="border-t border-[#e5c992]/10 pt-2">
            <div>
              <label className="text-[8px] text-[#888] tracking-widest">TARGET % OF BALANCE</label>
              <div className="flex items-center gap-1.5 mt-0.5">
                <input type="number" value={sizerTargetPct}
                  onChange={(e) => setSizerTargetPct(e.target.value)}
                  placeholder="2" step="0.1" min="0"
                  className="flex-1 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50" />
                <span className="text-[10px] text-[#888]">% = {fmtMoney(riskCalc.targetDollar)}</span>
              </div>
            </div>

            <div className="mt-2 bg-black/60 border border-[#e5c992]/10 rounded p-2">
              <div className="flex items-baseline justify-between">
                <span className="text-[9px] text-[#888] tracking-widest">TP DISTANCE</span>
                <span className={`text-sm font-bold tabular-nums ${
                  riskCalc.tradeable ? "text-[#e5c992]" : "text-[#888]"
                }`}>
                  {riskCalc.tradeable && riskCalc.targetPoints > 0
                    ? `${riskCalc.targetPoints.toFixed(1)} pts`
                    : "—"}
                </span>
              </div>
              {riskCalc.tradeable && riskCalc.rrRatio > 0 && (
                <div className="flex items-baseline justify-between mt-0.5">
                  <span className="text-[9px] text-[#888] tracking-widest">R:R</span>
                  <span className={`text-[11px] font-bold tabular-nums ${
                    riskCalc.rrRatio >= 2 ? "text-[#e5c992]"
                    : riskCalc.rrRatio >= 1 ? "text-[#c89b4e]"
                    : "text-[#b87333]"
                  }`}>
                    1:{riskCalc.rrRatio.toFixed(2)}
                  </span>
                </div>
              )}
              {riskCalc.tradeable && riskCalc.rrRatio > 0 && riskCalc.rrRatio < 1 && (
                <div className="text-[9px] text-[#b87333] mt-1 leading-snug italic">
                  TP is closer than stop — you're risking more than you stand to make.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}
