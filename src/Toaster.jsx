import React, { useEffect, useState } from "react";
import { X, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import { subscribe, toast } from "./lib/toast.js";

const ICONS = {
  success: CheckCircle2,
  error: AlertTriangle,
  info: Info,
};

const STYLES = {
  success: "border-emerald-500/40 text-emerald-200 bg-emerald-500/10",
  error: "border-rose-500/50 text-rose-200 bg-rose-500/15",
  info: "border-[#e5c992]/40 text-[#e5c992] bg-[#e5c992]/10",
};

export default function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => subscribe(setItems), []);
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm pointer-events-none">
      {items.map((t) => {
        const Icon = ICONS[t.type] || Info;
        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-2 px-3 py-2 border rounded backdrop-blur-sm text-[12px] shadow-lg animate-[fadeIn_0.15s_ease-out] ${STYLES[t.type] || STYLES.info}`}
            style={{ background: "rgba(0,0,0,0.85)" }}
          >
            <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <div className="flex-1 leading-snug whitespace-pre-line">{t.msg}</div>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="opacity-60 hover:opacity-100 transition flex-shrink-0"
              aria-label="Dismiss"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
