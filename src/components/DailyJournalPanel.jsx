import React from "react";
import { BookOpen } from "lucide-react";
import { Panel } from "./panels.jsx";

export default function DailyJournalPanel({
  journalGood,
  setJournalGood,
  journalBad,
  setJournalBad,
  journalFocus,
  setJournalFocus,
  journalEditingDate,
  setJournalEditingDate,
  journalEntries,
  journalHistory,
  todayStr,
  saveJournalEntry,
}) {
  const targetDate = journalEditingDate || todayStr;
  const hasContent = journalGood.trim() || journalBad.trim() || journalFocus.trim();
  const hasExistingEntry = !!journalEntries[targetDate];

  return (
    <Panel
      title="DAILY JOURNAL"
      icon={BookOpen}
      accent="slate"
      subtitle={journalEditingDate ? `REVIEWING · ${journalEditingDate}` : "TODAY · REFLECTION"}
      right={
        journalEditingDate && (
          <button
            onClick={() => setJournalEditingDate(null)}
            className="axm-btn-ghost"
            style={{ fontSize: "9px", padding: "4px 10px" }}
          >
            ← TODAY
          </button>
        )
      }
    >
      <div style={{ padding: "18px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "6px" }}>
              <span className="axm-serif axm-champagne" style={{ fontSize: "14px", fontStyle: "italic" }}>I.</span>
              <span className="axm-eyebrow">What went well today</span>
            </div>
            <textarea
              value={journalGood}
              onChange={(e) => setJournalGood(e.target.value)}
              placeholder="A specific win — an execution, a restraint, a lesson acted on…"
              rows={2}
              className="axm-input"
              style={{
                width: "100%",
                resize: "vertical",
                fontSize: "12px",
                fontFamily: "'Inter', sans-serif",
                lineHeight: 1.5,
                padding: "10px 12px"
              }}
            />
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "6px" }}>
              <span className="axm-serif" style={{ fontSize: "14px", fontStyle: "italic", color: "var(--axm-copper)" }}>II.</span>
              <span className="axm-eyebrow">What went wrong or was avoidable</span>
            </div>
            <textarea
              value={journalBad}
              onChange={(e) => setJournalBad(e.target.value)}
              placeholder="Be honest. Name the mistake, not just the outcome…"
              rows={2}
              className="axm-input"
              style={{
                width: "100%",
                resize: "vertical",
                fontSize: "12px",
                fontFamily: "'Inter', sans-serif",
                lineHeight: 1.5,
                padding: "10px 12px"
              }}
            />
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "6px" }}>
              <span className="axm-serif axm-champagne" style={{ fontSize: "14px", fontStyle: "italic" }}>III.</span>
              <span className="axm-eyebrow">Focus for tomorrow</span>
            </div>
            <textarea
              value={journalFocus}
              onChange={(e) => setJournalFocus(e.target.value)}
              placeholder="One specific thing to watch for or do differently…"
              rows={2}
              className="axm-input"
              style={{
                width: "100%",
                resize: "vertical",
                fontSize: "12px",
                fontFamily: "'Inter', sans-serif",
                lineHeight: 1.5,
                padding: "10px 12px"
              }}
            />
          </div>
        </div>

        <div style={{ marginTop: "16px", display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={saveJournalEntry}
            disabled={!hasContent && !hasExistingEntry}
            className="axm-btn-primary"
            style={{ fontSize: "10px", letterSpacing: "3px" }}
          >
            {hasExistingEntry ? "UPDATE ENTRY" : "SAVE ENTRY"}
          </button>
        </div>

        {journalHistory.length === 0 ? (
          <div style={{ marginTop: "20px", paddingTop: "18px", borderTop: "1px solid var(--axm-hairline)", textAlign: "center" }}>
            <BookOpen style={{ width: "16px", height: "16px", margin: "0 auto 8px", opacity: 0.35, color: "var(--axm-text-faint)" }} />
            <div style={{ fontSize: "10px", color: "var(--axm-text-faint)", lineHeight: 1.5 }}>
              Your daily reflections will appear here.
            </div>
            <div style={{ fontSize: "9px", color: "var(--axm-text-faint)", marginTop: "3px", opacity: 0.7 }}>
              Two sentences a day compounds fast.
            </div>
          </div>
        ) : (
          <div style={{ marginTop: "20px", paddingTop: "18px", borderTop: "1px solid var(--axm-hairline)" }}>
            <div className="axm-eyebrow" style={{ marginBottom: "12px" }}>
              Past reflections · {journalHistory.length}
            </div>
            <div style={{ maxHeight: "180px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "1px" }}>
              {journalHistory.slice(0, 30).map((entry) => {
                const isToday = entry.date === todayStr;
                const isSelected = entry.date === journalEditingDate;
                const entryDate = new Date(entry.date + "T12:00:00");
                const preview = entry.good || entry.bad || entry.focus || "";
                return (
                  <button
                    key={entry.date}
                    onClick={() => setJournalEditingDate(isToday ? null : entry.date)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      background: isSelected ? "rgba(229,201,146,0.06)" : "transparent",
                      border: "none",
                      borderBottom: "1px solid var(--axm-hairline)",
                      padding: "10px 12px",
                      cursor: "pointer",
                      transition: "background 0.15s"
                    }}
                    onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "rgba(229,201,146,0.03)"; }}
                    onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                  >
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "10px" }}>
                      <div className="axm-serif axm-tabular" style={{ fontSize: "12px", color: isToday ? "var(--axm-champagne)" : "var(--axm-text-dim)" }}>
                        {entryDate.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}
                        {isToday && <span className="axm-eyebrow" style={{ marginLeft: "8px", color: "var(--axm-champagne)" }}>TODAY</span>}
                      </div>
                      <div style={{ display: "flex", gap: "4px" }}>
                        {entry.good && <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--axm-champagne)" }} />}
                        {entry.bad && <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--axm-copper)" }} />}
                        {entry.focus && <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--axm-champagne-dim)" }} />}
                      </div>
                    </div>
                    <div style={{
                      fontSize: "11px",
                      color: "var(--axm-text-muted)",
                      marginTop: "4px",
                      fontStyle: "italic",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    }}>
                      {preview}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Panel>
  );
}
