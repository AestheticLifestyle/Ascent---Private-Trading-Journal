import React from "react";
import { BookOpen, Plus, Calendar, Trophy, Trash2 } from "lucide-react";
import { Panel, JournalStat } from "./panels.jsx";
import { fmtMoney } from "../lib/format.js";
import TradeForm from "./TradeForm.jsx";
import DayDetail from "./DayDetail.jsx";

export default function TradeJournalPanel({
  // Trade form
  showTradeForm,
  setShowTradeForm,
  formSide,
  setFormSide,
  formAmount,
  setFormAmount,
  formR,
  setFormR,
  formSymbol,
  setFormSymbol,
  formDate,
  setFormDate,
  formTime,
  setFormTime,
  formSetup,
  setFormSetup,
  formNote,
  setFormNote,
  formMistakes,
  toggleFormMistake,
  mistakeTags,
  todayStr,
  addTrade,
  // Day detail
  selectedDay,
  setSelectedDay,
  editingTradeId,
  editAmount,
  setEditAmount,
  editR,
  setEditR,
  editSide,
  setEditSide,
  editSymbol,
  setEditSymbol,
  editSetup,
  setEditSetup,
  editNote,
  setEditNote,
  editMistakes,
  toggleEditMistake,
  startEditTrade,
  cancelEditTrade,
  saveEditTrade,
  deleteTrade,
  // Calendar + stats
  calendarData,
  maxDayAbs,
  hoveredDay,
  setHoveredDay,
  journalStats,
  openLogForDate,
}) {
  return (
    <Panel
      title="TRADE JOURNAL" icon={BookOpen} accent="emerald" subtitle="28-DAY CHECK-IN"
      right={
        <button
          onClick={() => setShowTradeForm(!showTradeForm)}
          className="flex items-center gap-1 text-[9px] tracking-widest px-2 py-0.5 rounded-sm border border-[#e5c992]/40 bg-[#e5c992]/8 text-[#e5c992] hover:bg-[#e5c992]/15 transition-colors font-bold"
        >
          <Plus className="w-3 h-3" /> LOG
        </button>
      }
    >
      <TradeForm
        visible={showTradeForm}
        formSide={formSide}
        setFormSide={setFormSide}
        formAmount={formAmount}
        setFormAmount={setFormAmount}
        formR={formR}
        setFormR={setFormR}
        formSymbol={formSymbol}
        setFormSymbol={setFormSymbol}
        formDate={formDate}
        setFormDate={setFormDate}
        formTime={formTime}
        setFormTime={setFormTime}
        formSetup={formSetup}
        setFormSetup={setFormSetup}
        formNote={formNote}
        setFormNote={setFormNote}
        formMistakes={formMistakes}
        toggleFormMistake={toggleFormMistake}
        mistakeTags={mistakeTags}
        todayStr={todayStr}
        onCommit={addTrade}
        onCancel={() => setShowTradeForm(false)}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#e5c992]/12 border-b border-[#e5c992]/12 bg-black/40">
        <JournalStat label="TRADES" value={journalStats.recent.length} color="slate" />
        <JournalStat label="WINS" value={journalStats.wins} color="emerald" />
        <JournalStat label="LOSSES" value={journalStats.losses} color="rose" />
        <JournalStat label="PF" value={journalStats.profitFactor ? journalStats.profitFactor.toFixed(2) : "—"}
          color={journalStats.profitFactor >= 1.5 ? "emerald" : journalStats.profitFactor >= 1 ? "amber" : "rose"} />
      </div>

      <div className="p-3">
        {selectedDay ? (
          <DayDetail
            selectedDay={selectedDay}
            calendarData={calendarData}
            onBack={() => { setSelectedDay(null); cancelEditTrade(); }}
            onLogForDate={(key) => { setSelectedDay(null); openLogForDate(key); }}
            editingTradeId={editingTradeId}
            editAmount={editAmount}
            setEditAmount={setEditAmount}
            editR={editR}
            setEditR={setEditR}
            editSide={editSide}
            setEditSide={setEditSide}
            editSymbol={editSymbol}
            setEditSymbol={setEditSymbol}
            editSetup={editSetup}
            setEditSetup={setEditSetup}
            editNote={editNote}
            setEditNote={setEditNote}
            editMistakes={editMistakes}
            toggleEditMistake={toggleEditMistake}
            mistakeTags={mistakeTags}
            startEditTrade={startEditTrade}
            cancelEditTrade={cancelEditTrade}
            saveEditTrade={saveEditTrade}
            deleteTrade={deleteTrade}
          />
        ) : (
          <>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] text-[#888] tracking-widest flex items-center gap-1">
                <Calendar className="w-3 h-3" /> LAST 28 DAYS
              </span>
              <div className="flex items-center gap-1 text-[8px] text-[#888]">
                <div className="w-2 h-2 bg-[#b87333]/70 rounded-sm" />
                <div className="w-2 h-2 bg-[#b87333]/30 rounded-sm" />
                <div className="w-2 h-2 bg-[#141414] rounded-sm" />
                <div className="w-2 h-2 bg-[#e5c992]/20 rounded-sm" />
                <div className="w-2 h-2 bg-[#e5c992]/70 rounded-sm" />
              </div>
            </div>

            {calendarData.every((d) => !d.hasData) && (
              <div className="mb-2 px-3 py-2.5 rounded border border-[#e5c992]/10 bg-[#0a0a0a]/60 text-center">
                <div className="text-[10px] text-[#aaa] leading-snug">
                  Your last 30 days will fill in here as you log trades.
                </div>
                <div className="text-[9px] text-[#555] mt-1">
                  Click any square to log a trade for that day.
                </div>
              </div>
            )}

            <div className="grid grid-cols-7 gap-1">
              {calendarData.map((day, idx) => {
                const intensity = day.hasData ? Math.min(1, Math.abs(day.pnl) / maxDayAbs) : 0;
                const bg = !day.hasData ? "rgba(30,41,59,0.6)"
                  : day.pnl >= 0 ? `rgba(16,185,129,${0.2 + intensity * 0.6})`
                  : `rgba(244,63,94,${0.2 + intensity * 0.6})`;
                const isToday = idx === calendarData.length - 1;
                return (
                  <button
                    key={day.key}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onClick={() => {
                      if (day.hasData) {
                        setSelectedDay(day.key);
                      } else {
                        openLogForDate(day.key);
                      }
                    }}
                    className={`aspect-square rounded-sm transition-all hover:scale-110 hover:ring-1 hover:ring-[#e5c992]/35 cursor-pointer ${isToday ? "ring-1 ring-[#e5c992]/60" : ""}`}
                    style={{ background: bg }}
                  />
                );
              })}
            </div>

            <div className="mt-2 min-h-[32px] text-[10px]">
              {hoveredDay ? (
                <div className="bg-black/80 border border-[#e5c992]/10 rounded px-2 py-1 slide-in">
                  <div className="flex items-center justify-between">
                    <span className="text-[#aaa] tabular-nums">{hoveredDay.key}</span>
                    {hoveredDay.hasData ? (
                      <span className={`font-bold tabular-nums ${hoveredDay.pnl >= 0 ? "text-[#e5c992]" : "text-[#b87333]"}`}>
                        {fmtMoney(hoveredDay.pnl)} · {hoveredDay.trades.length}x
                      </span>
                    ) : (
                      <span className="text-[#555]">click to log</span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-[#555] text-center italic text-[9px] pt-1">
                  Hover to peek · click to view or log
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <div className="border-t border-[#e5c992]/12">
        <div className="px-3 py-1.5 bg-black/40 flex items-center justify-between">
          <span className="text-[9px] text-[#888] tracking-widest">RECENT</span>
          <span className="text-[9px] text-[#555]">{journalStats.recent.length} logged</span>
        </div>
        <div className="max-h-48 overflow-y-auto divide-y divide-[#e5c992]/10">
          {journalStats.recent.length === 0 && (
            <div className="p-4 text-center text-[10px] text-[#555]">
              <Trophy className="w-4 h-4 mx-auto mb-1 opacity-40" />
              No trades yet. Click <span className="text-[#e5c992]">+ LOG</span> to start.
            </div>
          )}
          {journalStats.recent.map((t) => (
            <div key={t.id} className="px-3 py-1.5 hover:bg-[#0a0a0a] group flex items-center gap-2">
              <div className={`w-1 self-stretch rounded-full ${t.amount >= 0 ? "bg-[#e5c992]" : "bg-[#b87333]"}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="text-[#888] tabular-nums">{t.date.slice(5, 10)}</span>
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
              <div className={`text-[11px] font-bold tabular-nums ${t.amount >= 0 ? "text-[#e5c992]" : "text-[#b87333]"}`}>
                {fmtMoney(t.amount)}
              </div>
              <button onClick={() => deleteTrade(t.id)}
                className="opacity-0 group-hover:opacity-100 text-[#555] hover:text-[#b87333] transition">
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
