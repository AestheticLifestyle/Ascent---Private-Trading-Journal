import React from "react";
import { ArrowDownToLine, ArrowUpFromLine, PencilLine } from "lucide-react";

// Inline deposit / withdraw / edit-starting-balance form.
export default function CashForm({
  visible,
  cashMode, setCashMode,
  cashAmount, setCashAmount,
  cashDate, setCashDate,
  cashNote, setCashNote,
  startingBalance,
  todayStr,
  onCommit,
  onCancel,
}) {
  if (!visible) return null;
  return (
    <div className="border border-[#e5c992]/10 bg-black/60 rounded p-2 slide-in space-y-2">
      <div className="grid grid-cols-3 gap-1">
        <button onClick={() => setCashMode("DEPOSIT")}
          className={`py-1.5 rounded text-[9px] font-bold tracking-widest border transition-all flex items-center justify-center gap-1 ${
            cashMode === "DEPOSIT" ? "bg-sky-500/20 border-sky-500/50 text-[#e5c992]" : "bg-[#0a0a0a] border-[#e5c992]/10 text-[#888] hover:border-[#e5c992]/15"
          }`}>
          <ArrowDownToLine className="w-3 h-3" /> DEPOSIT
        </button>
        <button onClick={() => setCashMode("WITHDRAW")}
          className={`py-1.5 rounded text-[9px] font-bold tracking-widest border transition-all flex items-center justify-center gap-1 ${
            cashMode === "WITHDRAW" ? "bg-[#c89b4e]/15 border-[#c89b4e]/40 text-[#c89b4e]" : "bg-[#0a0a0a] border-[#e5c992]/10 text-[#888] hover:border-[#e5c992]/15"
          }`}>
          <ArrowUpFromLine className="w-3 h-3" /> WITHDRAW
        </button>
        <button onClick={() => setCashMode("START")}
          className={`py-1.5 rounded text-[9px] font-bold tracking-widest border transition-all flex items-center justify-center gap-1 ${
            cashMode === "START" ? "bg-[#e5c992]/15 border-[#e5c992]/40 text-[#e5c992]" : "bg-[#0a0a0a] border-[#e5c992]/10 text-[#888] hover:border-[#e5c992]/15"
          }`}>
          <PencilLine className="w-3 h-3" /> EDIT START
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[8px] text-[#888] tracking-widest">AMOUNT $</label>
          <input type="number" value={cashAmount} onChange={e => setCashAmount(e.target.value)}
            placeholder={cashMode === "START" ? String(startingBalance) : "0.00"} autoFocus
            className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50" />
        </div>
        {cashMode !== "START" && (
          <div>
            <label className="text-[8px] text-[#888] tracking-widest">DATE</label>
            <input type="date" value={cashDate} max={todayStr}
              onChange={e => setCashDate(e.target.value)}
              className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50 [color-scheme:dark]" />
          </div>
        )}
      </div>

      {cashMode !== "START" && (
        <div>
          <label className="text-[8px] text-[#888] tracking-widest">NOTE (optional)</label>
          <input type="text" value={cashNote} onChange={e => setCashNote(e.target.value)}
            placeholder={cashMode === "DEPOSIT" ? "wire from checking" : "payout to bank"}
            className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50" />
        </div>
      )}

      {cashMode === "START" && (
        <div className="text-[9px] text-[#888] italic leading-snug">
          Editing the starting balance sets the baseline equity (before any deposits, withdrawals, or trades). Use this to match what your broker showed when you began journaling.
        </div>
      )}

      <div className="flex gap-2">
        <button onClick={onCommit} disabled={!cashAmount}
          className="flex-1 py-1.5 rounded text-[10px] font-bold tracking-widest bg-[#e5c992]/15 border border-[#e5c992]/40 text-[#e5c992] hover:bg-[#e5c992]/20 disabled:opacity-40 disabled:cursor-not-allowed transition">
          {cashMode === "START" ? "UPDATE" : "COMMIT"}
        </button>
        <button onClick={onCancel}
          className="px-3 py-1.5 rounded text-[10px] font-bold tracking-widest border border-[#e5c992]/15 text-[#aaa] hover:text-[#e8e8e8] transition">
          CANCEL
        </button>
      </div>
    </div>
  );
}
