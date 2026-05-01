import React from "react";
import { Wallet, Settings, Trash2, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import { Panel } from "./panels.jsx";
import { fmtMoney } from "../lib/format.js";
import CashForm from "./CashForm.jsx";

export default function BalanceLedgerPanel({
  currentBalance,
  startingBalance,
  netCashFlow,
  totalTradePnL,
  ledger,
  showCashForm,
  setShowCashForm,
  cashMode,
  setCashMode,
  cashAmount,
  setCashAmount,
  cashDate,
  setCashDate,
  cashNote,
  setCashNote,
  todayStr,
  addCashEvent,
  deleteCashEvent,
}) {
  const depositTotal = ledger.filter((e) => e.type === "DEPOSIT").reduce((s, e) => s + e.amount, 0);
  const withdrawTotal = ledger.filter((e) => e.type === "WITHDRAW").reduce((s, e) => s + e.amount, 0);

  return (
    <Panel
      title="ACCOUNT BALANCE"
      icon={Wallet}
      accent={currentBalance >= startingBalance + netCashFlow ? "emerald" : "rose"}
      subtitle="EQUITY · P&L · CASH"
      right={
        <button
          onClick={() => setShowCashForm(!showCashForm)}
          className="flex items-center gap-1 text-[9px] tracking-widest px-2 py-0.5 rounded-sm border border-[#e5c992]/15 text-[#aaa] hover:text-[#e8e8e8] hover:border-[#e5c992]/35 transition-colors font-bold"
        >
          <Settings className="w-3 h-3" /> MANAGE
        </button>
      }
    >
      <div style={{ padding: "16px" }}>
        <div style={{
          padding: "14px 16px",
          border: `1px solid ${
            totalTradePnL > 0 ? "rgba(229,201,146,0.2)"
            : totalTradePnL < 0 ? "rgba(184,115,51,0.2)"
            : "rgba(229,201,146,0.1)"
          }`,
          borderRadius: "2px",
          background: totalTradePnL > 0 ? "rgba(229,201,146,0.03)"
            : totalTradePnL < 0 ? "rgba(184,115,51,0.03)"
            : "transparent"
        }}>
          <div className="axm-eyebrow">Current equity</div>
          <div className="axm-serif axm-tabular" style={{
            fontSize: "32px",
            lineHeight: 1,
            fontWeight: 400,
            marginTop: "8px",
            color: totalTradePnL >= 0 ? "var(--axm-champagne)" : "var(--axm-copper)",
            textShadow: totalTradePnL >= 0 ? "0 0 12px rgba(229,201,146,0.25)" : "none"
          }}>
            {fmtMoney(currentBalance)}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginTop: "10px" }}>
            <span className="axm-eyebrow">Trade P&L</span>
            <span className="axm-serif axm-tabular" style={{
              fontSize: "12px",
              color: totalTradePnL >= 0 ? "var(--axm-champagne)" : "var(--axm-copper)"
            }}>
              {totalTradePnL >= 0 ? "+" : ""}{fmtMoney(totalTradePnL)}
            </span>
            {netCashFlow !== 0 && (
              <>
                <span style={{ color: "var(--axm-text-faint)", fontSize: "10px" }}>·</span>
                <span className="axm-eyebrow">Net cash</span>
                <span className="axm-serif axm-tabular" style={{
                  fontSize: "12px",
                  color: netCashFlow >= 0 ? "var(--axm-champagne-dim)" : "#c89b4e"
                }}>
                  {netCashFlow >= 0 ? "+" : ""}{fmtMoney(netCashFlow)}
                </span>
              </>
            )}
          </div>
        </div>

        <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "1fr 1px 1fr 1px 1fr", gap: "12px", alignItems: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div className="axm-eyebrow" style={{ fontSize: "8px" }}>Start</div>
            <div className="axm-serif axm-tabular" style={{ fontSize: "13px", color: "var(--axm-text)", marginTop: "3px" }}>{fmtMoney(startingBalance)}</div>
          </div>
          <div className="axm-hairline-v" style={{ height: "24px" }} />
          <div style={{ textAlign: "center" }}>
            <div className="axm-eyebrow" style={{ fontSize: "8px" }}>Deposits</div>
            <div className="axm-serif axm-tabular" style={{ fontSize: "13px", color: "var(--axm-champagne-dim)", marginTop: "3px" }}>
              +{fmtMoney(depositTotal)}
            </div>
          </div>
          <div className="axm-hairline-v" style={{ height: "24px" }} />
          <div style={{ textAlign: "center" }}>
            <div className="axm-eyebrow" style={{ fontSize: "8px" }}>Withdrawn</div>
            <div className="axm-serif axm-tabular" style={{ fontSize: "13px", color: "#c89b4e", marginTop: "3px" }}>
              −{fmtMoney(withdrawTotal)}
            </div>
          </div>
        </div>

        <CashForm
          visible={showCashForm}
          cashMode={cashMode}
          setCashMode={setCashMode}
          cashAmount={cashAmount}
          setCashAmount={setCashAmount}
          cashDate={cashDate}
          setCashDate={setCashDate}
          cashNote={cashNote}
          setCashNote={setCashNote}
          startingBalance={startingBalance}
          todayStr={todayStr}
          onCommit={addCashEvent}
          onCancel={() => setShowCashForm(false)}
        />

        {ledger.length > 0 ? (
          <div className="border-t border-[#e5c992]/10 pt-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] text-[#888] tracking-widest">CASH LEDGER</span>
              <span className="text-[9px] text-[#555]">{ledger.length} events</span>
            </div>
            <div className="max-h-32 overflow-y-auto divide-y divide-[#e5c992]/10">
              {ledger.map((e) => (
                <div key={e.id} className="py-1 px-1 hover:bg-[#0a0a0a] group flex items-center gap-2">
                  {e.type === "DEPOSIT"
                    ? <ArrowDownToLine className="w-3 h-3 text-[#e5c992] flex-shrink-0" />
                    : <ArrowUpFromLine className="w-3 h-3 text-[#c89b4e] flex-shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <span className="text-[#888] tabular-nums">{e.date.slice(5, 10)}</span>
                      <span className={`font-bold tracking-widest ${e.type === "DEPOSIT" ? "text-[#e5c992]" : "text-[#c89b4e]"}`}>
                        {e.type}
                      </span>
                    </div>
                    {e.note && <div className="text-[9px] text-[#888] truncate">{e.note}</div>}
                  </div>
                  <span className={`text-[11px] font-bold tabular-nums ${e.type === "DEPOSIT" ? "text-[#e5c992]" : "text-[#c89b4e]"}`}>
                    {e.type === "DEPOSIT" ? "+" : "−"}{fmtMoney(e.amount)}
                  </span>
                  <button onClick={() => deleteCashEvent(e.id)}
                    className="opacity-0 group-hover:opacity-100 text-[#555] hover:text-[#b87333] transition">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : !showCashForm && (
          <div className="border-t border-[#e5c992]/10 pt-3 text-center">
            <ArrowDownToLine className="w-4 h-4 mx-auto mb-1.5 text-[#555]" />
            <div className="text-[10px] text-[#888] leading-snug">
              No deposits or withdrawals yet.
            </div>
            <div className="text-[9px] text-[#555] mt-0.5">
              Track account flow with the + button above.
            </div>
          </div>
        )}
      </div>
    </Panel>
  );
}
