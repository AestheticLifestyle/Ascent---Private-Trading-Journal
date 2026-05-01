import React from "react";
import { Activity } from "lucide-react";
import { Panel } from "./panels.jsx";
import { fmtMoney } from "../lib/format.js";

export default function EquityCurvePanel({ equityCurve, curveMode, setCurveMode }) {
  return (
    <Panel
      title={curveMode === "pnl" ? "P&L CURVE" : "EQUITY CURVE"}
      icon={Activity}
      accent={equityCurve.change >= 0 ? "emerald" : "rose"}
      subtitle={curveMode === "pnl" ? "28 DAYS · TRADES ONLY" : "28 DAYS · FULL ACCOUNT"}
      right={
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurveMode("pnl")}
            className={`px-2 py-0.5 text-[9px] tracking-widest font-bold border rounded-sm transition-colors ${
              curveMode === "pnl"
                ? "bg-[#e5c992]/15 border-[#e5c992]/50 text-[#e5c992]"
                : "border-[#e5c992]/15 text-[#888] hover:text-[#c4c4c4]"
            }`}
            title="Trading P&L only (no deposits/withdrawals)"
          >
            P&amp;L
          </button>
          <button
            onClick={() => setCurveMode("equity")}
            className={`px-2 py-0.5 text-[9px] tracking-widest font-bold border rounded-sm transition-colors ${
              curveMode === "equity"
                ? "bg-[#e5c992]/15 border-[#e5c992]/50 text-[#e5c992]"
                : "border-[#e5c992]/15 text-[#888] hover:text-[#c4c4c4]"
            }`}
            title="Full account equity including deposits/withdrawals"
          >
            EQUITY
          </button>
        </div>
      }
    >
      <div style={{ padding: "18px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px", marginBottom: "16px" }}>
          <div>
            <div className="axm-eyebrow">28D change</div>
            <div className="axm-serif axm-tabular" style={{
              fontSize: "26px",
              lineHeight: 1,
              fontWeight: 400,
              marginTop: "6px",
              color: equityCurve.change >= 0 ? "var(--axm-champagne)" : "var(--axm-copper)",
              textShadow: equityCurve.change >= 0 ? "0 0 12px rgba(229,201,146,0.25)" : "none"
            }}>
              {equityCurve.change >= 0 ? "+" : ""}{fmtMoney(equityCurve.change)}
            </div>
            <div className="axm-tabular" style={{
              fontSize: "11px",
              color: equityCurve.pctChange >= 0 ? "var(--axm-champagne-dim)" : "var(--axm-copper)",
              marginTop: "4px"
            }}>
              {equityCurve.pctChange >= 0 ? "+" : ""}{equityCurve.pctChange.toFixed(2)}%
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="axm-eyebrow">Drawdown</div>
            <div className="axm-serif axm-tabular" style={{
              fontSize: "18px",
              fontWeight: 400,
              marginTop: "6px",
              color: equityCurve.currentDrawdown < 1 ? "var(--axm-text-dim)"
                : equityCurve.currentDrawdown < 5 ? "var(--axm-champagne-dim)"
                : "var(--axm-copper)"
            }}>
              −{equityCurve.currentDrawdown.toFixed(1)}%
            </div>
            <div style={{ fontSize: "10px", color: "var(--axm-text-faint)", marginTop: "4px", fontStyle: "italic" }}>
              from peak
            </div>
          </div>
        </div>

        {(() => {
          const W = 280;
          const H = 100;
          const PAD_X = 2;
          const PAD_Y = 6;
          const n = equityCurve.points.length;
          if (n === 0) {
            return (
              <div style={{
                height: "100px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                border: "1px dashed var(--axm-hairline)",
                borderRadius: "2px",
              }}>
                <Activity style={{ width: "16px", height: "16px", opacity: 0.35, color: "var(--axm-text-faint)", marginBottom: "6px" }} />
                <div style={{ fontSize: "10px", color: "var(--axm-text-faint)" }}>
                  Trade history will plot here.
                </div>
              </div>
            );
          }

          const xStep = (W - 2 * PAD_X) / (n - 1 || 1);
          const yScale = (val) => {
            const t = (val - equityCurve.min) / equityCurve.range;
            return H - PAD_Y - t * (H - 2 * PAD_Y);
          };

          const pathPoints = equityCurve.points.map((p, i) => ({
            x: PAD_X + i * xStep,
            y: yScale(p.balance),
            date: p.date,
            balance: p.balance
          }));

          const linePath = pathPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
          const areaPath = `${linePath} L${pathPoints[n - 1].x.toFixed(1)},${H - PAD_Y + 0.5} L${pathPoints[0].x.toFixed(1)},${H - PAD_Y + 0.5} Z`;

          const isPositive = equityCurve.change >= 0;
          const lineColor = isPositive ? "#e5c992" : "#b87333";
          const fillColor = isPositive ? "rgba(229,201,146,0.2)" : "rgba(184,115,51,0.15)";
          const fillColorFade = isPositive ? "rgba(229,201,146,0)" : "rgba(184,115,51,0)";

          const firstY = yScale(equityCurve.first);

          return (
            <div style={{ position: "relative" }}>
              <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block", overflow: "visible" }}>
                <defs>
                  <linearGradient id="axmEquityFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={fillColor} />
                    <stop offset="100%" stopColor={fillColorFade} />
                  </linearGradient>
                </defs>

                <line
                  x1={PAD_X} y1={firstY}
                  x2={W - PAD_X} y2={firstY}
                  stroke="rgba(229,201,146,0.1)"
                  strokeWidth="0.5"
                  strokeDasharray="2 3"
                />

                <path d={areaPath} fill="url(#axmEquityFill)" />

                <path
                  d={linePath}
                  fill="none"
                  stroke={lineColor}
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  style={{ filter: `drop-shadow(0 0 3px ${isPositive ? "rgba(229,201,146,0.4)" : "rgba(184,115,51,0.3)"})` }}
                />

                <circle
                  cx={pathPoints[n - 1].x}
                  cy={pathPoints[n - 1].y}
                  r="2"
                  fill={lineColor}
                  style={{ filter: `drop-shadow(0 0 3px ${lineColor})` }}
                />
              </svg>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", fontSize: "9px", color: "var(--axm-text-faint)", letterSpacing: "1px" }}>
                <span className="axm-tabular">
                  {new Date(equityCurve.points[0].date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                </span>
                <span>{fmtMoney(equityCurve.min)} — {fmtMoney(equityCurve.max)}</span>
                <span className="axm-tabular">
                  {new Date(equityCurve.points[n - 1].date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                </span>
              </div>
            </div>
          );
        })()}

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1px 1fr",
          gap: "10px",
          alignItems: "center",
          marginTop: "16px",
          paddingTop: "14px",
          borderTop: "1px solid var(--axm-hairline)"
        }}>
          <div style={{ textAlign: "center" }}>
            <div className="axm-eyebrow" style={{ fontSize: "8px" }}>Peak</div>
            <div className="axm-serif axm-tabular" style={{ fontSize: "14px", color: "var(--axm-champagne)", marginTop: "3px" }}>
              {fmtMoney(equityCurve.peak)}
            </div>
          </div>
          <div className="axm-hairline-v" style={{ height: "24px" }} />
          <div style={{ textAlign: "center" }}>
            <div className="axm-eyebrow" style={{ fontSize: "8px" }}>Current</div>
            <div className="axm-serif axm-tabular" style={{ fontSize: "14px", color: "var(--axm-text)", marginTop: "3px" }}>
              {fmtMoney(equityCurve.last)}
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}
