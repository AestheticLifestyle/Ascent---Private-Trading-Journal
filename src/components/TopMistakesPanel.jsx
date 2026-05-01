import React from "react";
import { AlertTriangle, Tag } from "lucide-react";
import { Panel } from "./panels.jsx";

export default function TopMistakesPanel({ mistakeStats }) {
  return (
    <Panel
      title="TOP MISTAKES"
      icon={AlertTriangle}
      accent="slate"
      subtitle={`${mistakeStats.total} TAGS · 30D`}
    >
      {mistakeStats.total === 0 ? (
        <div style={{ padding: "32px 16px", textAlign: "center" }}>
          <Tag style={{ width: "18px", height: "18px", margin: "0 auto 10px", color: "var(--axm-text-faint)", opacity: 0.4 }} />
          <div style={{ fontSize: "11px", color: "var(--axm-text-faint)", fontStyle: "italic" }}>
            No mistakes tagged yet. Tag your losing trades to see patterns.
          </div>
        </div>
      ) : (
        <div style={{ padding: "16px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {mistakeStats.ranked.slice(0, 5).map((m, idx) => (
              <div key={m.id} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span className="axm-serif axm-tabular" style={{
                  fontSize: "13px",
                  color: idx === 0 ? "var(--axm-copper)" : "var(--axm-text-faint)",
                  width: "18px",
                  fontStyle: "italic"
                }}>
                  {idx + 1}
                </span>
                <span style={{
                  fontSize: "12px",
                  color: "var(--axm-text)",
                  flex: 1,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis"
                }}>
                  {m.label}
                </span>
                <div className="axm-bar-track" style={{ flex: 1, height: "2px", maxWidth: "140px", borderRadius: "1px", overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: `${m.pct}%`,
                    background: "var(--axm-copper)",
                    opacity: idx === 0 ? 1 : idx === 1 ? 0.75 : 0.5,
                    boxShadow: idx === 0 ? "0 0 4px rgba(184,115,51,0.3)" : "none"
                  }} />
                </div>
                <span className="axm-serif axm-tabular" style={{
                  fontSize: "12px",
                  color: "var(--axm-text-dim)",
                  width: "32px",
                  textAlign: "right"
                }}>
                  {m.count}×
                </span>
              </div>
            ))}
          </div>
          {mistakeStats.ranked.length > 0 && (
            <div style={{
              paddingTop: "16px",
              marginTop: "14px",
              borderTop: "1px solid var(--axm-hairline)",
              fontSize: "11px",
              color: "var(--axm-text-faint)",
              fontStyle: "italic",
              lineHeight: 1.5
            }}>
              Your leading pattern is <span style={{ color: "var(--axm-copper)", fontStyle: "normal" }} className="axm-serif">{mistakeStats.ranked[0].label.toLowerCase()}</span>. Correcting this has the largest impact on equity.
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}
