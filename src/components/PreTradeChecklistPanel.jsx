import React from "react";
import { ClipboardCheck } from "lucide-react";
import { Panel } from "./panels.jsx";

export default function PreTradeChecklistPanel({
  checklist,
  checklistItems,
  checklistProgress,
  checklistComplete,
  toggleChecklistItem,
  resetChecklist,
}) {
  return (
    <Panel
      title="PRE-TRADE CHECKLIST"
      icon={ClipboardCheck}
      accent={checklistComplete ? "emerald" : "slate"}
      subtitle={`${checklistProgress}/${checklistItems.length} · SESSION GATE`}
      right={
        checklistProgress > 0 && (
          <button
            onClick={resetChecklist}
            className="text-[9px] tracking-widest text-[#888] hover:text-[#c4c4c4] font-bold"
          >
            RESET
          </button>
        )
      }
    >
      <div style={{ padding: "16px" }}>
        <div className="axm-bar-track" style={{ height: "2px", borderRadius: "1px", overflow: "hidden" }}>
          <div
            className={checklistComplete ? "axm-bar-fill-champ" : ""}
            style={{
              height: "100%",
              width: `${(checklistProgress / checklistItems.length) * 100}%`,
              background: checklistComplete ? "var(--axm-champagne)" : "rgba(229,201,146,0.5)",
              boxShadow: checklistComplete ? "0 0 6px rgba(229,201,146,0.45)" : "none",
              transition: "width 0.3s"
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "16px" }}>
          {checklistItems.map((item) => {
            const checked = !!checklist[item.id];
            return (
              <button
                key={item.id}
                onClick={() => toggleChecklistItem(item.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  textAlign: "left",
                  padding: "8px 10px",
                  background: checked ? "rgba(229,201,146,0.05)" : "transparent",
                  border: `1px solid ${checked ? "rgba(229,201,146,0.2)" : "rgba(229,201,146,0.08)"}`,
                  borderRadius: "2px",
                  cursor: "pointer",
                  transition: "all 0.15s"
                }}
              >
                <div style={{
                  width: "11px",
                  height: "11px",
                  flexShrink: 0,
                  background: checked ? "var(--axm-champagne)" : "transparent",
                  border: `1px solid ${checked ? "var(--axm-champagne)" : "rgba(229,201,146,0.35)"}`,
                  boxShadow: checked ? "0 0 6px rgba(229,201,146,0.5)" : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  {checked && <div style={{ width: "3px", height: "3px", background: "#000" }} />}
                </div>
                <span style={{
                  fontSize: "12px",
                  lineHeight: "1.4",
                  color: checked ? "var(--axm-text)" : "var(--axm-text-muted)"
                }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="axm-eyebrow" style={{
          marginTop: "16px",
          textAlign: "center",
          color: checklistComplete ? "var(--axm-champagne)" : "var(--axm-text-faint)"
        }}>
          {checklistComplete ? "✓ CLEARED FOR SESSION" : "COMPLETE BEFORE FIRST TRADE"}
        </div>
      </div>
    </Panel>
  );
}
