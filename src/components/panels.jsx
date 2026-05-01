// ──────────────────────────────────────────────────────────────
// PANEL & DISPLAY HELPERS
// Small stateless components shared across the dashboard layout.
// No business logic — pure display with props in, markup out.
// ──────────────────────────────────────────────────────────────
import React from "react";
import { fmt } from "../lib/format.js";

export function HeaderStat({ label, value, color }) {
  const c = {
    emerald: "var(--axm-champagne)",
    rose: "var(--axm-copper)",
    slate: "var(--axm-text)",
  }[color] || "var(--axm-text)";
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
      <span className="axm-eyebrow">{label}</span>
      <span className="axm-serif axm-tabular" style={{ fontSize: "13px", color: c, fontWeight: 400 }}>{value}</span>
    </div>
  );
}

export function JournalStat({ label, value, color }) {
  const c = {
    emerald: "var(--axm-champagne)",
    rose: "var(--axm-copper)",
    amber: "var(--axm-champagne-dim)",
    slate: "var(--axm-text)",
  }[color] || "var(--axm-text)";
  return (
    <div style={{ padding: "12px", textAlign: "center" }}>
      <div className="axm-eyebrow" style={{ fontSize: "8px" }}>{label}</div>
      <div className="axm-serif axm-tabular" style={{ fontSize: "16px", color: c, fontWeight: 400, marginTop: "4px" }}>{value}</div>
    </div>
  );
}

// Accent "emerald" maps to champagne, "rose" maps to copper — keeps the old
// semantic color API working against the luxury palette.
export function Panel({ title, subtitle, icon: Icon, accent = "slate", children, right }) {
  const iconColor =
    accent === "emerald" ? "var(--axm-champagne)"
    : accent === "rose" ? "var(--axm-copper)"
    : "var(--axm-text-faint)";

  return (
    <div className="axm-panel" style={{ overflow: "hidden" }}>
      <div className="axm-panel-head">
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {Icon && <Icon style={{ width: "13px", height: "13px", color: iconColor }} />}
          <span className="axm-eyebrow" style={{ color: "var(--axm-text-dim)", letterSpacing: "3px" }}>{title}</span>
          {subtitle && (
            <>
              <div style={{ width: "1px", height: "10px", background: "var(--axm-hairline)" }} />
              <span className="axm-eyebrow" style={{ letterSpacing: "2px", fontSize: "8px" }}>{subtitle}</span>
            </>
          )}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

export function ConfluenceRow({ label, signal, detail, fresh }) {
  const color = signal === "BULL" ? "var(--axm-champagne)" : signal === "BEAR" ? "var(--axm-copper)" : "var(--axm-text-faint)";
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px",
      background: "#000", padding: "6px 10px",
      border: "1px solid var(--axm-hairline)", borderRadius: "2px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: color }} />
        <span style={{ fontSize: "10px", color: "var(--axm-text-dim)", letterSpacing: "1px" }}>{label}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span className="axm-tabular" style={{ fontSize: "9px", color: "var(--axm-text-faint)" }}>{detail}</span>
        <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "2px", color }}>{signal}</span>
      </div>
    </div>
  );
}

export function LevelRow({ label, value, color, asset }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[8px] text-[#888] tracking-widest">{label}</span>
      <span className={`text-sm font-semibold tabular-nums ${color}`}>{fmt(value, asset === "BTC" ? 0 : 2)}</span>
    </div>
  );
}

export function CalcRow({ label, value, highlight }) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-[8px] text-[#888] tracking-widest">{label}</span>
      <span className={`text-xs tabular-nums ${highlight ? "text-[#e5c992] font-bold" : "text-[#e8e8e8]"}`}>{value}</span>
    </div>
  );
}

export function ToggleChip({ active, onClick, color, children }) {
  const activeCls = {
    emerald: "bg-[#e5c992]/15 border-[#e5c992]/50 text-[#e5c992]",
    amber:   "bg-[#c89b4e]/15 border-[#c89b4e]/40 text-[#c89b4e]",
    sky:     "bg-sky-500/20 border-sky-500/50 text-[#e5c992]",
  }[color];
  return (
    <button onClick={onClick}
      className={`px-2 py-0.5 text-[9px] tracking-widest font-bold border rounded-sm transition-colors ${
        active ? activeCls : "border-[#e5c992]/15 text-[#888] hover:text-[#c4c4c4]"
      }`}
    >
      {children}
    </button>
  );
}

export function ChartTooltip({ active, payload, symbol }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-black/95 border border-[#e5c992]/15 rounded-sm px-2 py-1.5 text-[10px] font-mono shadow-xl">
      <div className="text-[#888] tracking-widest mb-1">BAR #{d.t}</div>
      <div className="space-y-0.5 tabular-nums">
        <div className="flex justify-between gap-4"><span className="text-[#aaa]">CLOSE</span><span className="text-[#e8e8e8] font-bold">{fmt(d.close, symbol === "BTC" ? 0 : 2)}</span></div>
        <div className="flex justify-between gap-4"><span className="text-[#e5c992]">EMA20</span><span className="text-[#c4c4c4]">{fmt(d.ema20, symbol === "BTC" ? 0 : 2)}</span></div>
        <div className="flex justify-between gap-4"><span className="text-purple-400">EMA50</span><span className="text-[#c4c4c4]">{fmt(d.ema50, symbol === "BTC" ? 0 : 2)}</span></div>
        <div className="flex justify-between gap-4"><span className="text-[#aaa]">RSI</span><span className="text-[#c4c4c4]">{d.rsi.toFixed(1)}</span></div>
      </div>
    </div>
  );
}

export function SentimentGauge({ value }) {
  const angle = (value / 100) * 180 - 90;
  const radius = 70;
  const cx = 100, cy = 85;
  const arc = (startAng, endAng, r) => {
    const s = ((180 - startAng) * Math.PI) / 180;
    const e = ((180 - endAng) * Math.PI) / 180;
    const x1 = cx + r * Math.cos(s);
    const y1 = cy - r * Math.sin(s);
    const x2 = cx + r * Math.cos(e);
    const y2 = cy - r * Math.sin(e);
    const large = endAng - startAng > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };
  return (
    <div className="relative w-full">
      <svg viewBox="0 0 200 110" className="w-full">
        <path d={arc(0, 40, radius)}   stroke="#f43f5e" strokeWidth="10" fill="none" strokeOpacity="0.6" />
        <path d={arc(40, 70, radius)}  stroke="#f97316" strokeWidth="10" fill="none" strokeOpacity="0.6" />
        <path d={arc(70, 110, radius)} stroke="#eab308" strokeWidth="10" fill="none" strokeOpacity="0.6" />
        <path d={arc(110, 140, radius)} stroke="#84cc16" strokeWidth="10" fill="none" strokeOpacity="0.6" />
        <path d={arc(140, 180, radius)} stroke="#10b981" strokeWidth="10" fill="none" strokeOpacity="0.6" />
        {[0, 25, 50, 75, 100].map(pct => {
          const a = ((180 - (pct / 100) * 180) * Math.PI) / 180;
          const x1 = cx + (radius + 4) * Math.cos(a);
          const y1 = cy - (radius + 4) * Math.sin(a);
          const x2 = cx + (radius + 10) * Math.cos(a);
          const y2 = cy - (radius + 10) * Math.sin(a);
          return <line key={pct} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#475569" strokeWidth="1" />;
        })}
        <g transform={`rotate(${angle} ${cx} ${cy})`}>
          <line x1={cx} y1={cy} x2={cx} y2={cy - radius + 8} stroke="#f1f5f9" strokeWidth="2" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="4" fill="#f1f5f9" />
          <circle cx={cx} cy={cy} r="2" fill="#0f172a" />
        </g>
        <text x="18" y="105" fill="#f43f5e" fontSize="8" fontFamily="monospace" fontWeight="bold">BEAR</text>
        <text x="164" y="105" fill="#10b981" fontSize="8" fontFamily="monospace" fontWeight="bold">BULL</text>
      </svg>
      <div className="text-center -mt-2">
        <div className={`display-font text-base font-bold ${
          value > 60 ? "text-[#e5c992]" : value < 40 ? "text-[#b87333]" : "text-[#c89b4e]"
        }`}>
          {value > 75 ? "EXTREME GREED" : value > 55 ? "GREED" : value > 45 ? "NEUTRAL" : value > 25 ? "FEAR" : "EXTREME FEAR"}
        </div>
      </div>
    </div>
  );
}
