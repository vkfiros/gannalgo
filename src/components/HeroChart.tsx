import { useEffect, useState } from "react";

/**
 * Animated trading dashboard mockup for the hero.
 * Pure SVG/CSS — lightweight, renders crisp at any size.
 */
export function HeroChart() {
  const [price, setPrice] = useState(2641.5);

  useEffect(() => {
    const id = setInterval(() => {
      setPrice((p) => +(p + (Math.random() - 0.45) * 1.5).toFixed(2));
    }, 1400);
    return () => clearInterval(id);
  }, []);

  // Static-ish line — animated draw via CSS
  const points =
    "0,140 30,128 60,134 90,118 120,124 150,108 180,112 210,96 240,102 270,84 300,90 330,72 360,78 390,60 420,66 450,48";

  return (
    <div
      className="relative tilt-card"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 20,
        padding: 22,
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        boxShadow:
          "0 30px 80px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(45,212,191,0.05) inset",
      }}
    >
      {/* Animated border sweep */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 20,
          padding: 1,
          background:
            "linear-gradient(135deg, rgba(45,212,191,0.4), transparent 40%, transparent 60%, rgba(45,212,191,0.3))",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          pointerEvents: "none",
          opacity: 0.6,
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 32, height: 32, borderRadius: 8,
              background: "linear-gradient(135deg, #2DD4BF, #5EEAD4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, color: "#07070A", fontSize: 14,
            }}
          >
            X
          </div>
          <div>
            <div className="text-white font-semibold text-sm">XAUUSD</div>
            <div className="text-white/40 text-[10px] uppercase tracking-wider">Gold · 30M</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.3)" }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "#22C55E", animation: "livePulse 1.4s ease-in-out infinite" }} />
          <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "#22C55E" }}>Live</span>
        </div>
      </div>

      {/* Price */}
      <div className="mt-4 flex items-baseline gap-3">
        <div className="font-display text-white" style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-1px" }}>
          {price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </div>
        <div className="text-teal text-sm font-semibold">+0.84%</div>
      </div>

      {/* Chart */}
      <div className="mt-3 relative" style={{ height: 160 }}>
        <svg viewBox="0 0 450 160" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="hc-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hc-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="100%" stopColor="#2DD4BF" />
            </linearGradient>
          </defs>
          {/* Grid */}
          {[0, 40, 80, 120].map((y) => (
            <line key={y} x1="0" x2="450" y1={y} y2={y} stroke="rgba(255,255,255,0.04)" />
          ))}
          {/* Area */}
          <polygon
            points={`${points} 450,160 0,160`}
            fill="url(#hc-fill)"
          />
          {/* Line */}
          <polyline
            points={points}
            fill="none"
            stroke="url(#hc-line)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 1200,
              strokeDashoffset: 1200,
              animation: "chartDrawIn 2s 0.3s cubic-bezier(0.16,1,0.3,1) forwards",
            }}
          />
          {/* Live dot */}
          <circle cx="450" cy="48" r="5" fill="#2DD4BF" style={{ filter: "drop-shadow(0 0 8px #2DD4BF)" }} />
          <circle cx="450" cy="48" r="10" fill="none" stroke="#2DD4BF" strokeWidth="1.5" opacity="0.5">
            <animate attributeName="r" values="5;14;5" dur="1.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0;0.6" dur="1.6s" repeatCount="indefinite" />
          </circle>
        </svg>

        {/* Buy signal label */}
        <div
          className="absolute"
          style={{
            top: 10, right: 10,
            background: "rgba(34,197,94,0.15)",
            border: "1px solid rgba(34,197,94,0.4)",
            borderRadius: 8,
            padding: "4px 10px",
            fontSize: 10,
            color: "#22C55E",
            fontWeight: 700,
            letterSpacing: "1px",
            animation: "fadeUp 0.6s 1.8s both",
          }}
        >
          BUY · TP 2,668
        </div>
      </div>

      {/* Stats row */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Accuracy", value: "93.7%" },
          { label: "Win/Loss", value: "187/13" },
          { label: "Avg R:R", value: "1:3.2" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-lg px-3 py-2"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div className="text-[9px] uppercase tracking-wider text-white/40">{s.label}</div>
            <div className="text-sm font-semibold text-white mt-0.5">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
