import React from "react";
import {
  ArrowLeft, Check, X, Tag, Trash2, PencilLine, Plus, BookOpen,
} from "lucide-react";
import { fmtMoney } from "../lib/format.js";
import { ASSETS } from "../lib/constants.js";

// Day-detail panel: shows trades for a single day with inline edit/delete/add.
// Rendered when selectedDay is set; calendarData is the full 30-day dataset.
export default function DayDetail({
  selectedDay,
  calendarData,
  onBack,
  onLogForDate,
  editingTradeId,
  editAmount, setEditAmount,
  editR, setEditR,
  editSide, setEditSide,
  editSymbol, setEditSymbol,
  editSetup, setEditSetup,
  editNote, setEditNote,
  editMistakes,
  toggleEditMistake,
  mistakeTags,
  startEditTrade,
  cancelEditTrade,
  saveEditTrade,
  deleteTrade,
}) {
  const day = calendarData.find(d => d.key === selectedDay);
  const dayTrades = day ? day.trades : [];
  const dayPnL = day ? day.pnl : 0;
  const dayDate = new Date(selectedDay + "T12:00:00Z");
  const prettyDate = dayDate.toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric",
  }).toUpperCase();

  return (
    <div className="slide-in">
      {/* Day header with back button */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[9px] tracking-widest text-[#888] hover:text-[#e8e8e8] transition font-bold"
        >
          <ArrowLeft className="w-3 h-3" /> BACK
        </button>
        <span className="text-[9px] text-[#888] tracking-widest tabular-nums">{prettyDate}</span>
      </div>

      {/* Day summary card */}
      <div className={`rounded border p-2 mb-2 ${
        !day || !day.hasData ? "bg-[#141414]/30 border-[#e5c992]/15"
        : dayPnL >= 0 ? "bg-[#e5c992]/8 border-[#e5c992]/30"
        : "bg-[#b87333]/10 border-[#b87333]/25"
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[9px] text-[#888] tracking-widest">DAILY P&L</div>
            <div className={`text-lg font-bold tabular-nums ${
              !day || !day.hasData ? "text-[#888]"
              : dayPnL >= 0 ? "text-[#e5c992]" : "text-[#b87333]"
            }`}>
              {day && day.hasData ? fmtMoney(dayPnL) : "—"}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[9px] text-[#888] tracking-widest">TRADES</div>
            <div className="text-lg font-bold tabular-nums text-[#e8e8e8]">{dayTrades.length}</div>
          </div>
        </div>
      </div>

      {/* Trade list — inline-editable */}
      <div className="max-h-72 overflow-y-auto space-y-1 border border-[#e5c992]/10 rounded p-1 bg-black/30">
        {dayTrades.length === 0 && (
          <div className="py-6 text-center text-[10px] text-[#555]">
            <BookOpen className="w-4 h-4 mx-auto mb-1 opacity-40" />
            No trades logged for this day.
          </div>
        )}
        {dayTrades.map(t => (
          <div key={t.id} className={`rounded border p-2 transition ${
            editingTradeId === t.id
              ? "bg-[#0a0a0a] border-[#e5c992]/40"
              : "bg-[#0a0a0a] border-[#e5c992]/10 hover:border-[#e5c992]/15"
          }`}>
            {editingTradeId === t.id ? (
              /* Inline edit form */
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-1">
                  <button onClick={() => setEditSide("WIN")}
                    className={`py-1 rounded text-[9px] font-bold tracking-widest border transition flex items-center justify-center gap-1 ${
                      editSide === "WIN" ? "bg-[#e5c992]/15 border-[#e5c992]/60 text-[#e5c992]"
                      : "bg-[#0a0a0a] border-[#e5c992]/10 text-[#888]"
                    }`}>
                    <Check className="w-3 h-3" /> WIN
                  </button>
                  <button onClick={() => setEditSide("LOSS")}
                    className={`py-1 rounded text-[9px] font-bold tracking-widest border transition flex items-center justify-center gap-1 ${
                      editSide === "LOSS" ? "bg-[#b87333]/15 border-[#b87333]/60 text-[#b87333]"
                      : "bg-[#0a0a0a] border-[#e5c992]/10 text-[#888]"
                    }`}>
                    <X className="w-3 h-3" /> LOSS
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <div>
                    <label className="text-[8px] text-[#888] tracking-widest">AMOUNT $</label>
                    <input type="number" value={editAmount} autoFocus
                      onChange={e => setEditAmount(e.target.value)}
                      className="w-full mt-0.5 bg-black border border-[#e5c992]/10 rounded px-1.5 py-0.5 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50" />
                  </div>
                  <div>
                    <label className="text-[8px] text-[#888] tracking-widest">R</label>
                    <input type="number" step="0.1" value={editR}
                      onChange={e => setEditR(e.target.value)}
                      className="w-full mt-0.5 bg-black border border-[#e5c992]/10 rounded px-1.5 py-0.5 text-xs text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50" />
                  </div>
                </div>
                <div>
                  <label className="text-[8px] text-[#888] tracking-widest">SYMBOL</label>
                  <select value={editSymbol} onChange={e => setEditSymbol(e.target.value)}
                    className="w-full mt-0.5 bg-black border border-[#e5c992]/10 rounded px-1.5 py-0.5 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50">
                    {Object.keys(ASSETS).map(k => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[8px] text-[#888] tracking-widest">SETUP</label>
                  <input type="text" value={editSetup}
                    onChange={e => setEditSetup(e.target.value)}
                    placeholder="break of range / EMA retest"
                    className="w-full mt-0.5 bg-black border border-[#e5c992]/10 rounded px-1.5 py-0.5 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50" />
                </div>
                <div>
                  <label className="text-[8px] text-[#888] tracking-widest">NOTE</label>
                  <input type="text" value={editNote}
                    onChange={e => setEditNote(e.target.value)}
                    className="w-full mt-0.5 bg-black border border-[#e5c992]/10 rounded px-1.5 py-0.5 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50" />
                </div>
                {editSide === "LOSS" && (
                  <div>
                    <label className="text-[8px] text-[#888] tracking-widest flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5" /> MISTAKES
                    </label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {mistakeTags.map(tag => {
                        const active = editMistakes.includes(tag.id);
                        return (
                          <button
                            key={tag.id}
                            onClick={() => toggleEditMistake(tag.id)}
                            className={`px-1.5 py-0.5 text-[9px] tracking-wider font-bold border rounded-sm transition-colors ${
                              active
                                ? "bg-[#b87333]/15 border-[#b87333]/40 text-[#b87333]"
                                : "border-[#e5c992]/15 text-[#888] hover:text-[#c4c4c4]"
                            }`}
                          >
                            {tag.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
                <div className="flex gap-1">
                  <button onClick={() => saveEditTrade(t.id)} disabled={!editAmount}
                    className="flex-1 py-1 rounded text-[9px] font-bold tracking-widest bg-[#e5c992]/15 border border-[#e5c992]/40 text-[#e5c992] hover:bg-[#e5c992]/20 disabled:opacity-40 transition">
                    SAVE
                  </button>
                  <button onClick={cancelEditTrade}
                    className="px-2 py-1 rounded text-[9px] font-bold tracking-widest border border-[#e5c992]/15 text-[#aaa] hover:text-[#e8e8e8] transition">
                    CANCEL
                  </button>
                  <button onClick={() => { if (confirm("Delete this trade?")) { deleteTrade(t.id); cancelEditTrade(); } }}
                    className="px-2 py-1 rounded text-[9px] font-bold tracking-widest border border-[#b87333]/25 text-[#b87333] hover:bg-[#b87333]/10 transition">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ) : (
              /* Read-only row */
              <button
                onClick={() => startEditTrade(t)}
                className="w-full flex items-center gap-2 text-left group"
              >
                <div className={`w-1 self-stretch rounded-full ${t.amount >= 0 ? "bg-[#e5c992]" : "bg-[#b87333]"}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="text-[#aaa] font-bold">{t.symbol}</span>
                    {t.r != null && (
                      <span className={`text-[9px] tabular-nums ${t.r >= 0 ? "text-[#e5c992]" : "text-[#b87333]"}`}>
                        {t.r >= 0 ? "+" : ""}{t.r.toFixed(2)}R
                      </span>
                    )}
                  </div>
                  {t.setup && <div className="text-[10px] text-[#c4c4c4] truncate mt-0.5 font-semibold">{t.setup}</div>}
                  {t.note && <div className="text-[9px] text-[#888] truncate mt-0.5 italic">{t.note}</div>}
                </div>
                <div className={`text-sm font-bold tabular-nums ${t.amount >= 0 ? "text-[#e5c992]" : "text-[#b87333]"}`}>
                  {fmtMoney(t.amount)}
                </div>
                <PencilLine className="w-3 h-3 text-[#555] group-hover:text-[#c4c4c4] transition" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add trade for this day */}
      <button
        onClick={() => onLogForDate(selectedDay)}
        className="mt-2 w-full py-1.5 rounded text-[10px] font-bold tracking-widest bg-[#e5c992]/8 border border-[#e5c992]/30 text-[#e5c992] hover:bg-[#e5c992]/15 transition flex items-center justify-center gap-1.5"
      >
        <Plus className="w-3 h-3" /> LOG TRADE FOR {prettyDate}
      </button>
    </div>
  );
}
