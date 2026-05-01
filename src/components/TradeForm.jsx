import React from "react";
import { Check, X, Tag } from "lucide-react";
import { ASSETS } from "../lib/constants.js";

// Inline trade-logging form. Rendered only when `visible` is true.
// All form field state + handlers live in the parent; this is pure markup.
export default function TradeForm({
  visible,
  formSide, setFormSide,
  formAmount, setFormAmount,
  formR, setFormR,
  formSymbol, setFormSymbol,
  formDate, setFormDate,
  formTime, setFormTime,
  formSetup, setFormSetup,
  formNote, setFormNote,
  formMistakes, toggleFormMistake,
  mistakeTags,
  todayStr,
  onCommit,
  onCancel,
}) {
  if (!visible) return null;
  return (
    <div className="p-3 border-b border-[#e5c992]/12 bg-black/60 slide-in space-y-2">
      <div className="grid grid-cols-2 gap-2">
        <button onClick={() => setFormSide("WIN")}
          className={`py-2 rounded text-[10px] font-bold tracking-widest border transition-all flex items-center justify-center gap-1.5 ${
            formSide === "WIN" ? "bg-[#e5c992]/15 border-[#e5c992]/60 text-[#e5c992]" : "bg-[#0a0a0a] border-[#e5c992]/10 text-[#888] hover:border-[#e5c992]/15"
          }`}>
          <Check className="w-3.5 h-3.5" /> WIN
        </button>
        <button onClick={() => setFormSide("LOSS")}
          className={`py-2 rounded text-[10px] font-bold tracking-widest border transition-all flex items-center justify-center gap-1.5 ${
            formSide === "LOSS" ? "bg-[#b87333]/15 border-[#b87333]/60 text-[#b87333]" : "bg-[#0a0a0a] border-[#e5c992]/10 text-[#888] hover:border-[#e5c992]/15"
          }`}>
          <X className="w-3.5 h-3.5" /> LOSS
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[8px] text-[#888] tracking-widest">AMOUNT $</label>
          <input type="number" value={formAmount} onChange={e => setFormAmount(e.target.value)} placeholder="0.00" autoFocus
            className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50" />
        </div>
        <div>
          <label className="text-[8px] text-[#888] tracking-widest">R-MULTIPLE</label>
          <input type="number" step="0.1" value={formR} onChange={e => setFormR(e.target.value)} placeholder="1.5"
            className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50" />
        </div>
      </div>

      <div>
        <label className="text-[8px] text-[#888] tracking-widest">SYMBOL</label>
        <select value={formSymbol} onChange={e => setFormSymbol(e.target.value)}
          className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50">
          {Object.keys(ASSETS).map(k => <option key={k} value={k}>{k}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[8px] text-[#888] tracking-widest">DATE</label>
          <input
            type="date"
            value={formDate}
            max={todayStr}
            onChange={e => setFormDate(e.target.value)}
            className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50 [color-scheme:dark]"
          />
        </div>
        <div>
          <label className="text-[8px] text-[#888] tracking-widest">TIME</label>
          <input
            type="time"
            value={formTime}
            onChange={e => setFormTime(e.target.value)}
            className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50 [color-scheme:dark]"
          />
        </div>
      </div>

      {/* Quick-select date shortcuts */}
      <div className="flex gap-1">
        {[
          { label: "TODAY", offset: 0 },
          { label: "YESTERDAY", offset: 1 },
          { label: "−2D", offset: 2 },
          { label: "−3D", offset: 3 },
          { label: "−7D", offset: 7 },
        ].map(({ label, offset }) => {
          const d = new Date();
          d.setDate(d.getDate() - offset);
          const dStr = d.toISOString().slice(0, 10);
          const isActive = formDate === dStr;
          return (
            <button
              key={label}
              onClick={() => setFormDate(dStr)}
              className={`flex-1 text-[10px] tracking-widest font-bold py-1 rounded-sm border transition-colors ${
                isActive
                  ? "bg-[#e5c992]/15 border-[#e5c992]/50 text-[#e5c992]"
                  : "border-[#e5c992]/15 text-[#888] hover:text-[#c4c4c4] hover:border-[#e5c992]/25"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div>
        <label className="text-[8px] text-[#888] tracking-widest">SETUP (optional)</label>
        <input type="text" value={formSetup} onChange={e => setFormSetup(e.target.value)} placeholder="break of range / EMA retest / gap fill"
          className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50" />
      </div>

      <div>
        <label className="text-[8px] text-[#888] tracking-widest">NOTE (optional)</label>
        <input type="text" value={formNote} onChange={e => setFormNote(e.target.value)} placeholder="clean breakout, followed plan"
          className="w-full mt-0.5 bg-[#0a0a0a] border border-[#e5c992]/10 rounded px-2 py-1 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50" />
      </div>

      {/* Mistake tags — only for losing trades */}
      {formSide === "LOSS" && (
        <div className="slide-in">
          <div className="flex items-center justify-between">
            <label className="text-[8px] text-[#888] tracking-widest flex items-center gap-1">
              <Tag className="w-2.5 h-2.5" /> WHAT WENT WRONG (optional)
            </label>
            {formMistakes.length > 0 && (
              <span className="text-[10px] text-[#b87333] tabular-nums">{formMistakes.length} selected</span>
            )}
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            {mistakeTags.map(tag => {
              const active = formMistakes.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  onClick={() => toggleFormMistake(tag.id)}
                  className={`px-1.5 py-0.5 text-[9px] tracking-wider font-bold border rounded-sm transition-colors ${
                    active
                      ? "bg-[#b87333]/15 border-[#b87333]/40 text-[#b87333]"
                      : "border-[#e5c992]/15 text-[#888] hover:text-[#c4c4c4] hover:border-[#e5c992]/25"
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex gap-2 pt-1">
        <button onClick={onCommit} disabled={!formAmount}
          className="flex-1 py-1.5 rounded text-[10px] font-bold tracking-widest bg-[#e5c992]/15 border border-[#e5c992]/40 text-[#e5c992] hover:bg-[#e5c992]/20 disabled:opacity-40 disabled:cursor-not-allowed transition">
          COMMIT
        </button>
        <button onClick={onCancel}
          className="px-3 py-1.5 rounded text-[10px] font-bold tracking-widest border border-[#e5c992]/15 text-[#aaa] hover:text-[#e8e8e8] transition">
          CANCEL
        </button>
      </div>
    </div>
  );
}
