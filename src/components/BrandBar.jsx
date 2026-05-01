import React from "react";
import { Settings } from "lucide-react";

// Sticky top header: logo · live clock (desktop only) · checklist status · settings.
export default function BrandBar({
  clock,
  checklistComplete,
  checklistProgress,
  checklistItemsLength,
  onOpenSettings,
}) {
  return (
    <header className="sticky top-0 z-20 bg-black border-b" style={{ borderColor: "var(--axm-hairline-bright)" }}>
      <div className="grid items-center gap-3 px-4 py-3 md:gap-6 md:px-8 md:py-[18px] md:[grid-template-columns:1fr_auto_1fr]">
        {/* Logo (left) */}
        <div style={{ display: "flex", alignItems: "baseline", gap: "14px" }}>
          <div style={{
            width: "24px", height: "24px",
            border: "1.5px solid var(--axm-champagne)",
            transform: "rotate(45deg)",
            position: "relative",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <div style={{ width: "6px", height: "6px", background: "var(--axm-champagne)", boxShadow: "0 0 6px rgba(229,201,146,0.5)" }} />
          </div>
          <div>
            <div className="axm-serif axm-champagne text-[17px] md:text-[20px]" style={{ letterSpacing: "5px", fontWeight: 500, lineHeight: 1 }}>ASCENT</div>
            <div className="axm-eyebrow hidden md:block" style={{ marginTop: "4px" }}>Private Trading Journal</div>
          </div>
        </div>

        {/* Live clock + date (center) — hidden on mobile to save space */}
        <div className="hidden md:block" style={{ textAlign: "center" }}>
          <div className="axm-serif axm-tabular" style={{ fontSize: "22px", color: "var(--axm-text)", letterSpacing: "1px", fontWeight: 400, lineHeight: 1 }}>
            {clock.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </div>
          <div className="axm-eyebrow" style={{ marginTop: "6px" }}>
            {clock.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </div>
        </div>

        {/* Status cluster (right) */}
        <div className="flex items-center justify-end gap-3 md:gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <div className={checklistProgress > 0 && !checklistComplete ? "axm-pulse" : ""} style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: checklistComplete ? "var(--axm-champagne)"
                : checklistProgress > 0 ? "var(--axm-copper)"
                : "#333",
              boxShadow: checklistComplete ? "0 0 8px rgba(229,201,146,0.6)" : "none",
            }} />
            <span className="axm-eyebrow">
              {checklistComplete ? "Ready to trade"
                : checklistProgress > 0 ? `Checklist · ${checklistProgress} / ${checklistItemsLength}`
                : "Checklist pending"}
            </span>
          </div>
          <button
            onClick={onOpenSettings}
            title="Settings"
            style={{ background: "transparent", border: "none", color: "var(--axm-text-faint)", cursor: "pointer", padding: "4px" }}
          >
            <Settings style={{ width: "14px", height: "14px" }} />
          </button>
        </div>
      </div>
    </header>
  );
}
