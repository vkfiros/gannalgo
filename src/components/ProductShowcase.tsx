import { Reveal } from "@/components/Reveal";

export function ProductShowcase() {
  return (
    <section className="px-6 py-32" style={{ background: "#07070A" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <div className="text-teal" style={{ fontSize: 12, letterSpacing: "4px", textTransform: "uppercase" }}>
              See It In Action
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-4 text-white" style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 900, lineHeight: 1.05 }}>
              The Vortex Core Engine on Your Charts
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-white/55 mx-auto" style={{ fontSize: 16, maxWidth: 600 }}>
              Real-time institutional pivot levels, buy/sell signals, and session markers — all on one chart.
            </p>
          </Reveal>
        </div>

        {/* IMAGE 1 — Browser mockup */}
        <Reveal delay={0.1}>
          <div className="mt-20 mx-auto" style={{ maxWidth: 1100 }}>
            <div
              className="overflow-hidden"
              style={{
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                background: "#0c0c0c",
              }}
            >
              {/* Browser chrome */}
              <div
                className="flex items-center gap-3 px-4"
                style={{ height: 36, background: "#1a1a1a", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="flex gap-1.5">
                  <span style={{ width: 11, height: 11, borderRadius: 999, background: "#FF5F57" }} />
                  <span style={{ width: 11, height: 11, borderRadius: 999, background: "#FEBC2E" }} />
                  <span style={{ width: 11, height: 11, borderRadius: 999, background: "#28C840" }} />
                </div>
                <div
                  className="flex-1 mx-4 text-center text-white/40"
                  style={{ fontSize: 11, background: "#0c0c0c", borderRadius: 6, padding: "4px 12px" }}
                >
                  tradingview.com/chart/XAUUSD
                </div>
              </div>
              <img
                src="/showcase-chart.png"
                alt="GannAlgo Vortex Core Engine on TradingView XAUUSD chart"
                loading="lazy"
                style={{ width: "100%", display: "block" }}
              />
            </div>
            <div className="text-center mt-4 text-teal" style={{ fontSize: 11, letterSpacing: "2px", textTransform: "uppercase" }}>
              XAUUSD · 30 MIN · Institutional Pivots · Live Signals
            </div>
          </div>
        </Reveal>

        {/* IMAGE 2 — Laptop with text right */}
        <div className="mt-32 grid grid-cols-1 lg:grid-cols-[6fr_4fr] gap-12 items-center">
          <Reveal>
            <img
              src="/showcase-laptop.png"
              alt="GannAlgo on a laptop with Dubai skyline"
              loading="lazy"
              style={{ width: "100%", borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,0.5)", display: "block" }}
            />
          </Reveal>
          <Reveal delay={0.15}>
            <div>
              <div className="text-teal" style={{ fontSize: 12, letterSpacing: "3px", textTransform: "uppercase" }}>
                Trade From Anywhere
              </div>
              <h3 className="mt-3 text-white font-display" style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.15 }}>
                Professional-Grade Signals on Desktop & Mobile
              </h3>
              <p className="mt-5 text-white/55" style={{ fontSize: 14, lineHeight: 1.8 }}>
                The Vortex Core Engine runs on TradingView — accessible from any device, any browser, anywhere in the world. Get buy/sell signals with exact entry, stop-loss, and take-profit levels.
              </p>
              <ul className="mt-6 space-y-2 text-white/75" style={{ fontSize: 14 }}>
                <li>✓ Works on TradingView (free account)</li>
                <li>✓ XAUUSD 30-minute timeframe</li>
                <li>✓ Auto-generated entry, SL & TP</li>
                <li>✓ Session markers (London, New York, Asian)</li>
              </ul>
              <a href="#" className="inline-flex items-center gap-2 mt-7 text-teal hover:underline" style={{ fontSize: 14, fontWeight: 600 }}>
                Try It Now →
              </a>
            </div>
          </Reveal>
        </div>

        {/* IMAGE 3 — Mobile, text left */}
        <div className="mt-32 grid grid-cols-1 lg:grid-cols-[4fr_6fr] gap-12 items-center">
          <Reveal>
            <div className="lg:order-1 order-2">
              <div className="text-teal" style={{ fontSize: 12, letterSpacing: "3px", textTransform: "uppercase" }}>
                Built For Your Lifestyle
              </div>
              <h3 className="mt-3 text-white font-display" style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.15 }}>
                Check Signals on the Go
              </h3>
              <p className="mt-5 text-white/55" style={{ fontSize: 14, lineHeight: 1.8 }}>
                Whether you're at your desk or on the move — the signals come to you. Open TradingView on your phone, check the signal, place the trade. Done in 30 seconds.
              </p>
              <a href="#" className="inline-flex items-center gap-2 mt-7 text-teal hover:underline" style={{ fontSize: 14, fontWeight: 600 }}>
                Get Started →
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <img
              src="/showcase-mobile.png"
              alt="GannAlgo on a mobile phone"
              loading="lazy"
              className="lg:order-2 order-1"
              style={{ width: "100%", borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,0.5)", display: "block" }}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
