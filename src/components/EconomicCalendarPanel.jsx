import React from "react";
import { Calendar } from "lucide-react";
import { Panel } from "./panels.jsx";
import { fmtCountdown } from "../lib/format.js";

export default function EconomicCalendarPanel({ econCalendar }) {
  return (
    <Panel
      title="ECONOMIC CALENDAR"
      icon={Calendar}
      accent="slate"
      subtitle={econCalendar.stale ? "HIGH-IMPACT · CACHED" : "HIGH-IMPACT · NEXT 14 DAYS"}
    >
      {econCalendar.loading ? (
        <div style={{ padding: "24px 18px", textAlign: "center" }}>
          <div className="axm-eyebrow axm-pulse">Loading calendar…</div>
        </div>
      ) : econCalendar.error ? (
        <div style={{ padding: "24px 18px", textAlign: "center" }}>
          <div style={{ fontSize: "11px", color: "var(--axm-copper)", fontStyle: "italic" }}>
            Calendar unavailable. Check connection.
          </div>
        </div>
      ) : econCalendar.events.length === 0 ? (
        <div style={{ padding: "24px 18px", textAlign: "center" }}>
          <div style={{ fontSize: "11px", color: "var(--axm-text-faint)", fontStyle: "italic" }}>
            No high-impact events scheduled in the next 14 days.
          </div>
        </div>
      ) : (
        <div style={{ padding: "6px 0" }}>
          {econCalendar.events.map((ev, idx) => {
            const ts = new Date(ev.time || `${ev.date}T00:00:00`).getTime();
            const isSoon = ts - Date.now() < 24 * 60 * 60 * 1000;
            const isImminent = ts - Date.now() < 2 * 60 * 60 * 1000;
            const eventTime = new Date(ts);
            const country = (ev.country || "").toUpperCase();
            const name = ev.event || ev.eventName || "Event";

            return (
              <div key={idx} style={{
                display: "grid",
                gridTemplateColumns: "46px 1fr auto",
                gap: "12px",
                alignItems: "center",
                padding: "12px 18px",
                borderBottom: idx < econCalendar.events.length - 1 ? "1px solid var(--axm-hairline)" : "none",
                background: isImminent ? "rgba(229,201,146,0.03)" : "transparent"
              }}>
                <div>
                  <div className="axm-serif" style={{
                    fontSize: "14px",
                    color: "var(--axm-champagne-dim)",
                    fontWeight: 500,
                    letterSpacing: "1px"
                  }}>
                    {country}
                  </div>
                  <div className="axm-eyebrow" style={{ fontSize: "8px", marginTop: "2px" }}>
                    {eventTime.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                  </div>
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: "12px",
                    color: "var(--axm-text)",
                    lineHeight: 1.3,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {name}
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginTop: "4px" }}>
                    <span className="axm-tabular" style={{ fontSize: "10px", color: "var(--axm-text-faint)", letterSpacing: "1px" }}>
                      {eventTime.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                    {(ev.estimate || ev.prev) && (
                      <span style={{ fontSize: "10px", color: "var(--axm-text-faint)" }}>
                        {ev.estimate && <>est <span className="axm-tabular axm-serif" style={{ color: "var(--axm-text-dim)" }}>{ev.estimate}{ev.unit || ""}</span></>}
                        {ev.estimate && ev.prev && <span style={{ color: "var(--axm-text-faint)", margin: "0 6px" }}>·</span>}
                        {ev.prev && <>prev <span className="axm-tabular axm-serif" style={{ color: "var(--axm-text-dim)" }}>{ev.prev}{ev.unit || ""}</span></>}
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div className="axm-serif axm-tabular" style={{
                    fontSize: isImminent ? "15px" : "13px",
                    fontWeight: 400,
                    color: isImminent ? "var(--axm-copper)"
                      : isSoon ? "var(--axm-champagne)"
                      : "var(--axm-text-dim)",
                    textShadow: isImminent ? "0 0 8px rgba(184,115,51,0.3)" : "none"
                  }}>
                    {fmtCountdown(ts, Date.now())}
                  </div>
                  {isImminent && (
                    <div className="axm-eyebrow axm-pulse" style={{ fontSize: "8px", color: "var(--axm-copper)", marginTop: "2px" }}>
                      Imminent
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {econCalendar.stale && (
            <div style={{
              padding: "10px 18px",
              borderTop: "1px solid var(--axm-hairline)",
              fontSize: "10px",
              color: "var(--axm-text-faint)",
              fontStyle: "italic",
              textAlign: "center"
            }}>
              Showing cached data · last fetch failed
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}
