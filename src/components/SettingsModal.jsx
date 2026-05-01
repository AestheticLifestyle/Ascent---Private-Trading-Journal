import React, { useState } from "react";
import {
  Settings, X, ClipboardCheck, Tag, ChevronUp, ChevronDown,
  Trash2, Download, Upload, Plus,
} from "lucide-react";
import { fmtMoney } from "../lib/format.js";

// Settings modal: three tabs (general / checklist / mistakes). Open when
// `view` is truthy — it holds the active tab id. `onClose` closes the modal,
// `onSwitchTab` changes tabs.
export default function SettingsModal({
  view,
  onClose,
  onSwitchTab,

  // General tab
  resetHour,
  setResetHour,
  riskPct,
  dailyTargetPct,
  dailyTargetState,
  maxDailyLossPct,
  dailyLossState,
  tradesCount,
  onExportJSON,
  onImportJSON,
  onExportCSV,
  onImportCSV,

  // Checklist tab
  checklistItems,
  onMoveChecklistItem,
  onUpdateChecklistItem,
  onDeleteChecklistItem,
  onAddChecklistItem,
  onResetChecklist,

  // Mistakes tab
  mistakeTags,
  onUpdateMistakeTag,
  onDeleteMistakeTag,
  onAddMistakeTag,
  onResetMistakeTags,
}) {
  if (!view) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#0a0a0a] border border-[#e5c992]/15 rounded-lg w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#e5c992]/10">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#aaa]" />
            <span className="text-xs font-bold tracking-widest text-[#e8e8e8]">SETTINGS</span>
          </div>
          <button
            onClick={onClose}
            className="text-[#888] hover:text-[#e8e8e8] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal tabs */}
        <div className="flex border-b border-[#e5c992]/10 bg-black/40">
          {[
            { id: "general", label: "GENERAL", icon: Settings },
            { id: "checklist", label: "CHECKLIST", icon: ClipboardCheck },
            { id: "mistakes", label: "MISTAKE TAGS", icon: Tag },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSwitchTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold tracking-widest border-b-2 transition-colors ${
                  active
                    ? "text-[#e5c992] border-[#e5c992]"
                    : "text-[#888] border-transparent hover:text-[#c4c4c4]"
                }`}
              >
                <Icon className="w-3 h-3" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Modal body */}
        <div className="flex-1 overflow-y-auto p-4">
          {view === "general" && (
            <div className="space-y-5">
              {/* Reset hour */}
              <div>
                <label className="text-[10px] text-[#aaa] tracking-widest font-bold">CHECKLIST RESET HOUR</label>
                <div className="flex items-center gap-3 mt-1">
                  <input
                    type="number"
                    min="0" max="23"
                    value={resetHour}
                    onChange={(e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!isNaN(v) && v >= 0 && v <= 23) setResetHour(v);
                    }}
                    className="w-16 bg-black border border-[#e5c992]/15 rounded px-2 py-1 text-sm text-[#e8e8e8] tabular-nums outline-none focus:border-[#e5c992]/50"
                  />
                  <span className="text-[11px] text-[#888]">
                    :00 local — checklist auto-resets once per day at this hour
                  </span>
                </div>
                <div className="text-[10px] text-[#555] mt-1 italic">
                  Defaults to 4:00 AM (before most sessions, after late-night reviews). Set to 0 if you want to reset at midnight.
                </div>
              </div>

              {/* Export / Import */}
              <div className="border-t border-[#e5c992]/10 pt-4">
                <label className="text-[10px] text-[#aaa] tracking-widest font-bold">BACKUP &amp; RESTORE</label>
                <div className="text-[10px] text-[#555] mt-1 italic leading-snug">
                  <span className="text-[#aaa] not-italic font-semibold">JSON</span> is a full backup (trades, ledger, settings, custom lists). Import replaces your current data.{" "}
                  <span className="text-[#aaa] not-italic font-semibold">CSV</span> is just the trade log, opens in Excel / Google Sheets. Import appends to your existing trades.
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <button
                    onClick={onExportJSON}
                    className="flex items-center gap-2 px-3 py-1.5 rounded text-[11px] font-bold tracking-wider bg-[#e5c992]/15 border border-[#e5c992]/40 text-[#e5c992] hover:bg-[#e5c992]/20 transition"
                  >
                    <Download className="w-3 h-3" />
                    EXPORT JSON
                  </button>
                  <label className="flex items-center gap-2 px-3 py-1.5 rounded text-[11px] font-bold tracking-wider border border-[#e5c992]/15 text-[#aaa] hover:text-[#e8e8e8] hover:border-[#e5c992]/25 transition cursor-pointer">
                    <Upload className="w-3 h-3" />
                    IMPORT JSON
                    <input
                      type="file"
                      accept="application/json,.json"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) onImportJSON(f);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <button
                    onClick={onExportCSV}
                    className="flex items-center gap-2 px-3 py-1.5 rounded text-[11px] font-bold tracking-wider bg-[#e5c992]/10 border border-[#e5c992]/30 text-[#e5c992] hover:bg-[#e5c992]/15 transition"
                  >
                    <Download className="w-3 h-3" />
                    EXPORT CSV
                  </button>
                  <label className="flex items-center gap-2 px-3 py-1.5 rounded text-[11px] font-bold tracking-wider border border-[#e5c992]/15 text-[#aaa] hover:text-[#e8e8e8] hover:border-[#e5c992]/25 transition cursor-pointer">
                    <Upload className="w-3 h-3" />
                    IMPORT CSV
                    <input
                      type="file"
                      accept="text/csv,.csv"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) onImportCSV(f);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Quick reference for current settings */}
              <div className="border-t border-[#e5c992]/10 pt-4 space-y-1 text-[10px] text-[#888]">
                <div className="flex justify-between">
                  <span>Current risk per trade</span>
                  <span className="tabular-nums text-[#e5c992]">{riskPct.toFixed(2)}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Current daily target</span>
                  <span className="tabular-nums text-[#e5c992]">{dailyTargetPct.toFixed(1)}% = {fmtMoney(dailyTargetState.target)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Current daily loss limit</span>
                  <span className="tabular-nums text-[#b87333]">{maxDailyLossPct.toFixed(1)}% = {fmtMoney(Math.abs(dailyLossState.lossLimit))}</span>
                </div>
                <div className="flex justify-between">
                  <span>Trades logged</span>
                  <span className="tabular-nums text-[#c4c4c4]">{tradesCount}</span>
                </div>
              </div>
            </div>
          )}

          {view === "checklist" && (
            <div className="space-y-3">
              <div className="text-[11px] text-[#888] leading-snug">
                Edit your pre-trade checklist. These items appear in the CHECKLIST panel each session. Keep them specific to your own trading plan — generic items get ignored.
              </div>
              <div className="space-y-1.5">
                {checklistItems.map((item, idx) => (
                  <div key={item.id} className="flex items-center gap-1.5 bg-black/40 border border-[#e5c992]/10 rounded px-2 py-1.5">
                    <div className="flex flex-col">
                      <button
                        onClick={() => onMoveChecklistItem(item.id, -1)}
                        disabled={idx === 0}
                        className="text-[#555] hover:text-[#c4c4c4] disabled:opacity-20 disabled:cursor-not-allowed transition"
                      >
                        <ChevronUp className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => onMoveChecklistItem(item.id, 1)}
                        disabled={idx === checklistItems.length - 1}
                        className="text-[#555] hover:text-[#c4c4c4] disabled:opacity-20 disabled:cursor-not-allowed transition"
                      >
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => onUpdateChecklistItem(item.id, e.target.value)}
                      className="flex-1 bg-transparent border-0 text-xs text-[#e8e8e8] outline-none focus:text-white"
                    />
                    <button
                      onClick={() => onDeleteChecklistItem(item.id)}
                      className="text-[#555] hover:text-[#b87333] transition"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <AddItemForm onAdd={onAddChecklistItem} placeholder="e.g. Trade is in direction of HTF trend" />
              <div className="flex justify-end pt-2">
                <button
                  onClick={onResetChecklist}
                  className="text-[10px] text-[#888] hover:text-[#b87333] tracking-widest transition"
                >
                  RESET TO DEFAULTS
                </button>
              </div>
            </div>
          )}

          {view === "mistakes" && (
            <div className="space-y-3">
              <div className="text-[11px] text-[#888] leading-snug">
                Customize the mistake tags you can apply to losing trades. Add tags specific to your patterns — "chased the open" or "ignored pivot" beats generic options every time.
              </div>
              <div className="space-y-1.5">
                {mistakeTags.map((tag) => (
                  <div key={tag.id} className="flex items-center gap-1.5 bg-black/40 border border-[#e5c992]/10 rounded px-2 py-1.5">
                    <Tag className="w-3 h-3 text-[#555] flex-shrink-0" />
                    <input
                      type="text"
                      value={tag.label}
                      onChange={(e) => onUpdateMistakeTag(tag.id, e.target.value)}
                      className="flex-1 bg-transparent border-0 text-xs text-[#e8e8e8] outline-none focus:text-white"
                    />
                    <button
                      onClick={() => onDeleteMistakeTag(tag.id)}
                      className="text-[#555] hover:text-[#b87333] transition"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <AddItemForm onAdd={onAddMistakeTag} placeholder="e.g. Chased the open" />
              <div className="flex justify-end pt-2">
                <button
                  onClick={onResetMistakeTags}
                  className="text-[10px] text-[#888] hover:text-[#b87333] tracking-widest transition"
                >
                  RESET TO DEFAULTS
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AddItemForm({ onAdd, placeholder }) {
  const [value, setValue] = useState("");
  const submit = () => {
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };
  return (
    <div className="flex gap-2 pt-1">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
        placeholder={placeholder}
        className="flex-1 bg-black border border-[#e5c992]/10 rounded px-2 py-1.5 text-xs text-[#e8e8e8] outline-none focus:border-[#e5c992]/50"
      />
      <button
        onClick={submit}
        disabled={!value.trim()}
        className="flex items-center gap-1 px-3 py-1.5 rounded text-[10px] font-bold tracking-widest bg-[#e5c992]/15 border border-[#e5c992]/40 text-[#e5c992] hover:bg-[#e5c992]/20 disabled:opacity-40 disabled:cursor-not-allowed transition"
      >
        <Plus className="w-3 h-3" />
        ADD
      </button>
    </div>
  );
}
