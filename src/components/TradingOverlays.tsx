import { useEffect, useState } from "react";

type Price = {
  key: string;
  label: string;
  price: number | null;
  changePct: number | null;
  up: boolean;
};

const FALLBACK: Price[] = [
  { key: "XAUUSD", label: "XAUUSD", price: 4567.8, changePct: 0.76, up: true },
  { key: "XAGUSD", label: "XAGUSD", price: 31.42, changePct: 0.8, up: true },
  { key: "BTCUSD", label: "BTCUSD", price: 98450, changePct: 2.8, up: true },
  { key: "ETHUSD", label: "ETHUSD", price: 3420, changePct: 1.2, up: true },
  { key: "USOIL", label: "USOIL", price: 71.2, changePct: -0.4, up: false },
  { key: "NIFTY50", label: "NIFTY 50", price: 24850, changePct: 0.5, up: true },
  { key: "NASDAQ", label: "NASDAQ", price: 19180, changePct: 0.9, up: true },
];

const DEC: Record<string, number> = {
  XAUUSD: 2, XAGUSD: 2, BTCUSD: 0, ETHUSD: 2, USOIL: 2, NIFTY50: 2, NASDAQ: 2,
};

function fmt(key: string, n: number) {
  const d = DEC[key] ?? 2;
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

function usePrices(intervalMs = 20000) {
  const [prices, setPrices] = useState<Price[]>(FALLBACK);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch("/api/public/prices", { cache: "no-store" });
        if (!r.ok) return;
        const j = await r.json();
        if (alive && Array.isArray(j.prices)) {
          setPrices((prev) =>
            j.prices.map((p: Price) =>
              p.price == null ? prev.find((x) => x.key === p.key) ?? p : p
            )
          );
        }
      } catch {}
    };
    load();
    const id = setInterval(load, intervalMs);
    return () => { alive = false; clearInterval(id); };
  }, [intervalMs]);
  return prices;
}

export function TickerTape() {
  const prices = usePrices(20000);
  const row = (
    <div className="flex items-center shrink-0" style={{ gap: 28, paddingRight: 28 }}>
      {prices.map((t, i) => (
        <span key={i} className="flex items-center gap-2 font-display" style={{ fontSize: 11, letterSpacing: "0.06em" }}>
          <span className="text-white">{t.label}</span>
          <span style={{ color: "rgba(255,255,255,0.7)" }}>
            {t.price != null ? fmt(t.key, t.price) : "—"}
          </span>
          {t.changePct != null && (
            <span style={{ color: t.up ? "#22C55E" : "#EF4444" }}>
              {t.up ? "▲" : "▼"} {t.up ? "+" : ""}{t.changePct.toFixed(2)}%
            </span>
          )}
          <span style={{ color: "rgba(255,255,255,0.2)" }}>•</span>
        </span>
      ))}
    </div>
  );
  return (
    <div
      className="fixed top-0 inset-x-0 z-[60] overflow-hidden"
      style={{ height: 32, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(45,212,191,0.15)" }}
    >
      <div className="flex h-full items-center" style={{ animation: "tickerScroll 45s linear infinite", width: "max-content" }}>
        {row}
        {row}
      </div>
    </div>
  );
}

export function TradingOverlays() {
  return null;
}
