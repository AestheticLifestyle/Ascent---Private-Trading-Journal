import React from "react";
import { Target } from "lucide-react";
import { Panel } from "./panels.jsx";
import { fmtMoney } from "../lib/format.js";

export default function MonthlyGoalPanel({ monthlyGoalState, monthlyTargetPct, setMonthlyTargetPct }) {
  return (
    <Panel
      title="MONTHLY GOAL"
      icon={Target}
      accent={monthlyGoalState.hit ? "emerald" : monthlyGoalState.paceDelta >= 0 ? "emerald" : "slate"}
      subtitle={monthlyGoalState.monthLabel.toUpperCase()}
      right={
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span className="axm-eyebrow">Target</span>
          <input
            type="number"
            step="0.5"
            min="1"
            max="100"
            value={monthlyTargetPct}
            onChange={(e) => setMonthlyTargetPct(Math.max(1, Math.min(100, parseFloat(e.target.value) || 10)))}
            className="axm-input axm-tabular"
            style={{ width: "52px", padding: "3px 6px", fontSize: "11px", textAlign: "right" }}
          />
          <span className="axm-eyebrow">%</span>
        </div>
      }
    >
      <div style={{ padding: "18px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ flex: 1 }}>
            <div className="axm-eyebrow">Month-to-date</div>
            <div className="axm-serif axm-tabular" style={{
              fontSize: "30px",
              lineHeight: 1,
              fontWeight: 400,
              marginTop: "6px",
              color: monthlyGoalState.mtdPnL >= 0 ? "var(--axm-champagne)" : "var(--axm-copper)",
              textShadow: monthlyGoalState.mtdPnL >= 0 ? "0 0 12px rgba(229,201,146,0.25)" : "none"
            }}>
              {monthlyGoalState.mtdPnL >= 0 ? "+" : ""}{fmtMoney(monthlyGoalState.mtdPnL)}
            </div>
            <div style={{ fontSize: "10px", color: "var(--axm-text-faint)", marginTop: "6px" }}>
              {monthlyGoalState.mtdTrades} {monthlyGoalState.mtdTrades === 1 ? "trade" : "trades"} · avg {monthlyGoalState.avgR >= 0 ? "+" : ""}{monthlyGoalState.avgR.toFixed(2)}R
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="axm-eyebrow">Of target</div>
            <div className="axm-serif axm-tabular axm-champagne" style={{ fontSize: "22px", fontWeight: 400, marginTop: "6px" }}>
              {monthlyGoalState.pctProgress.toFixed(0)}%
            </div>
            <div style={{ fontSize: "10px", color: "var(--axm-text-faint)", marginTop: "4px" }}>
              {fmtMoney(monthlyGoalState.targetDollar)} goal
            </div>
          </div>
        </div>

        <div style={{ marginTop: "16px" }}>
          <div className="axm-bar-track" style={{ height: "3px", position: "relative", overflow: "visible", borderRadius: "1px" }}>
            <div style={{
              height: "100%",
              width: `${monthlyGoalState.pctProgress}%`,
              background: monthlyGoalState.hit ? "var(--axm-champagne)"
                : monthlyGoalState.mtdPnL < 0 ? "var(--axm-copper)"
                : "var(--axm-champagne)",
              opacity: monthlyGoalState.mtdPnL < 0 ? 0.7 : 1,
              boxShadow: monthlyGoalState.hit ? "0 0 8px rgba(229,201,146,0.6)" : "0 0 4px rgba(229,201,146,0.3)",
              transition: "width 0.4s"
            }} />
            {monthlyGoalState.timePct > 0 && monthlyGoalState.timePct < 100 && (
              <div style={{
                position: "absolute",
                left: `${monthlyGoalState.timePct}%`,
                top: "-3px",
                width: "1px",
                height: "9px",
                background: "var(--axm-text-muted)"
              }} />
            )}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px", fontSize: "9px", color: "var(--axm-text-faint)", letterSpacing: "1px" }}>
            <span>0%</span>
            <span>Pace marker · {monthlyGoalState.timePct.toFixed(0)}% of month</span>
            <span>100%</span>
          </div>
        </div>

        <div style={{ marginTop: "14px", padding: "10px 12px", border: "1px solid var(--axm-hairline)", borderRadius: "2px" }}>
          {monthlyGoalState.hit ? (
            <div style={{ fontSize: "11px", color: "var(--axm-champagne)", fontStyle: "italic", lineHeight: 1.5 }}>
              Target reached. {monthlyGoalState.tradingDaysRemaining} {monthlyGoalState.tradingDaysRemaining === 1 ? "day" : "days"} of freedom left — consider reducing size.
            </div>
          ) : monthlyGoalState.paceDelta >= 5 ? (
            <div style={{ fontSize: "11px", color: "var(--axm-champagne)", fontStyle: "italic", lineHeight: 1.5 }}>
              Ahead of pace by <span className="axm-serif" style={{ fontStyle: "normal" }}>{monthlyGoalState.paceDelta.toFixed(0)}%</span>. Hold discipline — don't give it back.
            </div>
          ) : monthlyGoalState.paceDelta >= -5 ? (
            <div style={{ fontSize: "11px", color: "var(--axm-text-dim)", fontStyle: "italic", lineHeight: 1.5 }}>
              On pace. Keep executing your plan.
            </div>
          ) : (
            <div style={{ fontSize: "11px", color: "var(--axm-copper)", fontStyle: "italic", lineHeight: 1.5 }}>
              Behind pace by <span className="axm-serif" style={{ fontStyle: "normal" }}>{Math.abs(monthlyGoalState.paceDelta).toFixed(0)}%</span>. Don't force trades — quality over quantity.
            </div>
          )}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1px 1fr 1px 1fr",
          gap: "10px",
          alignItems: "center",
          marginTop: "16px",
          paddingTop: "14px",
          borderTop: "1px solid var(--axm-hairline)"
        }}>
          <div style={{ textAlign: "center" }}>
            <div className="axm-eyebrow" style={{ fontSize: "8px" }}>Days left</div>
            <div className="axm-serif axm-tabular" style={{ fontSize: "15px", color: "var(--axm-text)", marginTop: "3px" }}>
              {monthlyGoalState.tradingDaysRemaining}
            </div>
          </div>
          <div className="axm-hairline-v" style={{ height: "24px" }} />
          <div style={{ textAlign: "center" }}>
            <div className="axm-eyebrow" style={{ fontSize: "8px" }}>Needed / day</div>
            <div className="axm-serif axm-tabular" style={{
              fontSize: "15px",
              marginTop: "3px",
              color: monthlyGoalState.remaining <= 0 ? "var(--axm-champagne)" : "var(--axm-text)"
            }}>
              {monthlyGoalState.remaining <= 0 ? "—" : fmtMoney(monthlyGoalState.neededPerDay)}
            </div>
          </div>
          <div className="axm-hairline-v" style={{ height: "24px" }} />
          <div style={{ textAlign: "center" }}>
            <div className="axm-eyebrow" style={{ fontSize: "8px" }}>Needed R</div>
            <div className="axm-serif axm-tabular" style={{
              fontSize: "15px",
              marginTop: "3px",
              color: monthlyGoalState.remaining <= 0 ? "var(--axm-champagne)"
                : monthlyGoalState.neededRPerDay > 3 ? "var(--axm-copper)"
                : "var(--axm-text)"
            }}>
              {monthlyGoalState.remaining <= 0 ? "—" : `${monthlyGoalState.neededRPerDay >= 0 ? "+" : ""}${monthlyGoalState.neededRPerDay.toFixed(2)}R`}
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}
