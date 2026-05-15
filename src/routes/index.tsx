import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Youtube, Instagram, Send, ChevronDown, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import { Reveal } from "@/components/Reveal";
import { TickerTape } from "@/components/TradingOverlays";
import { CountUp } from "@/components/CountUp";
import { ProductShowcase } from "@/components/ProductShowcase";
import { HeroMotionBg } from "@/components/HeroMotionBg";
import { HeroChart } from "@/components/HeroChart";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GannAlgo — Precision Trading Indicators" },
      { name: "description", content: "Trade with mathematical certainty. Indicators powered by W.D. Gann's advanced theories." },
    ],
  }),
  component: Index,
});

const navLinks = ["Home", "Learn", "Products", "Communities", "Market Updates", "Contact Us"];

const steps = [
  { n: 1, label: "Buy $5K challenge", tag: "~$42" },
  { n: 2, label: "Get Vortex Core", tag: "$27/mo" },
  { n: 3, label: "Pass in 30 days", tag: "30 days" },
  { n: 4, label: "Scale to $50K", tag: "$2-4K/mo" },
  { n: 5, label: "Funded trader", tag: "2,500% ROI" },
];

const cardFeatures = [
  "Gann angles", "Square of nine", "Time cycles",
  "Buy/sell signals", "Multi-TF confluence", "Prop-firm optimized",
];

const PROP_FIRMS = [
  "FTMO", "TAKEPROFIT TRADER", "EARN2TRADE", "MAVEN TRADING",
  "ALPHA CAPITAL", "FUNDED ENGINEER", "BLUEBERRY FUNDED", "CITY TRADERS IMPERIUM",
  "THE FUNDED TRADER", "MY FUNDED FX", "TRUE FOREX FUNDS",
];

const cinematicFont = `'Syne', 'Space Grotesk', 'Inter', sans-serif`;

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [learnOpen, setLearnOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setScrollY(window.scrollY);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollHintOpacity = Math.max(0, 1 - scrollY / 200);

  // Scroll-driven hero parallax
  const { scrollY: motionScrollY } = useScroll();
  const heroY = useTransform(motionScrollY, [0, 600], [0, -120]);
  const heroOpacity = useTransform(motionScrollY, [0, 500], [1, 0]);
  const heroScale = useTransform(motionScrollY, [0, 600], [1, 0.92]);

  return (
    <div className="relative text-white" style={{ paddingTop: 32, background: "#07070A" }}>
      <TickerTape />

      {/* NAV */}
      <nav
        className="fixed inset-x-0 z-50 transition-all duration-300"
        style={
          scrolled
            ? { top: 32, backgroundColor: "rgba(10,10,10,0.9)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }
            : { top: 32, backgroundColor: "transparent" }
        }
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src="/gannalgo-logo.svg" alt="Gannalgo" style={{ height: 36, width: "auto" }} />
          </Link>
          <div className="hidden md:flex items-center gap-7 text-white/70" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "1px" }}>
            {navLinks.map((l) => {
              if (l === "Learn") {
                return (
                  <div key={l} className="relative" onMouseEnter={() => setLearnOpen(true)} onMouseLeave={() => setLearnOpen(false)}>
                    <button className="nav-link flex items-center gap-1" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "1px" }}>
                      Learn <ChevronDown className="w-3 h-3" />
                    </button>
                    {learnOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                        <div className="rounded-xl border border-white/10 bg-[#0A0A0A]/95 backdrop-blur-md py-2 min-w-[240px] shadow-xl">
                          <Link to="/learn/gann-theory" className="block px-4 py-2 text-white/80 hover:text-teal hover:bg-white/5" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "1px" }}>Learn Gann Theory</Link>
                          <Link to="/learn/elliott-wave" className="block px-4 py-2 text-white/80 hover:text-teal hover:bg-white/5" style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "1px" }}>Learn Elliott Wave Theory</Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              if (l === "Communities") {
                return <Link key={l} to="/communities" className="nav-link">{l}</Link>;
              }
              return <a key={l} href="#" className="nav-link">{l}</a>;
            })}
          </div>
          <button className="bg-teal text-black font-medium text-sm px-5 py-2 hover:scale-105 transition-transform" style={{ borderRadius: 50 }}>
            Get Started
          </button>
        </div>
      </nav>

      {/* HERO — modern editorial split layout */}
      <section
        className="relative px-6 overflow-hidden"
        style={{ minHeight: "100vh", zIndex: 10, paddingTop: 120, paddingBottom: 80 }}
      >
        <HeroMotionBg />

        <div className="relative max-w-7xl mx-auto" style={{ zIndex: 2 }}>
          <motion.div
            style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
            className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center"
          >
            {/* LEFT — text */}
            <div className="text-left">
              <Reveal>
                <span
                  className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-teal border border-teal/30 bg-teal/[0.06] rounded-full px-3.5 py-1.5"
                >
                  <span style={{ width: 5, height: 5, borderRadius: 999, background: "#2DD4BF", animation: "livePulse 1.4s ease-in-out infinite" }} />
                  First time ever in trading history
                </span>
              </Reveal>

              {/* Headline */}
              <h1
                className="mt-7"
                style={{
                  fontFamily: cinematicFont,
                  fontSize: "clamp(56px, 8.5vw, 120px)",
                  fontWeight: 800,
                  letterSpacing: "-3px",
                  lineHeight: 0.92,
                  margin: 0,
                }}
              >
                <span
                  style={{
                    display: "block",
                    background: "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.35) 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    animation: "gannFadeDown 0.9s cubic-bezier(0.16,1,0.3,1) both",
                  }}
                >
                  Trade with
                </span>
                <span
                  style={{
                    display: "block",
                    background: "linear-gradient(120deg, #2DD4BF 0%, #5EEAD4 50%, #ffffff 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    textShadow: "0 0 80px rgba(45,212,191,0.3)",
                    animation: "gannFadeUp 0.9s 0.15s cubic-bezier(0.16,1,0.3,1) both",
                  }}
                >
                  mathematical
                </span>
                <span
                  className="inline-flex items-baseline gap-3"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.35) 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    animation: "gannFadeUp 0.9s 0.3s cubic-bezier(0.16,1,0.3,1) both",
                  }}
                >
                  certainty.
                </span>
              </h1>

              <Reveal delay={0.5}>
                <p className="mt-7 text-white/60 max-w-md" style={{ fontSize: 16, lineHeight: 1.7 }}>
                  Precision indicators powered by W.D. Gann&apos;s advanced theories. Pass any prop firm in 30 days — guaranteed.
                </p>
              </Reveal>

              <Reveal delay={0.6}>
                <div className="flex items-center gap-3 mt-9">
                  <button className="btn-shimmer cta-pulse bg-teal text-black font-semibold text-sm px-7 py-3.5 rounded-full hover:scale-105 transition-transform inline-flex items-center gap-2">
                    GET FUNDED <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="btn-ghost border border-white/25 text-white text-sm px-7 py-3.5 rounded-full transition-colors">
                    SEE HOW IT WORKS
                  </button>
                </div>
              </Reveal>

              {/* Trust row */}
              <Reveal delay={0.75}>
                <div className="mt-10 flex items-center gap-7">
                  <div>
                    <div className="font-display text-2xl text-white" style={{ fontWeight: 800 }}>93.7<span className="text-teal">%</span></div>
                    <div className="text-[10px] uppercase tracking-wider text-white/40 mt-0.5">Accuracy</div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div>
                    <div className="font-display text-2xl text-white" style={{ fontWeight: 800 }}>2,500<span className="text-teal">+</span></div>
                    <div className="text-[10px] uppercase tracking-wider text-white/40 mt-0.5">Funded Traders</div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div>
                    <div className="font-display text-2xl text-white" style={{ fontWeight: 800 }}>30<span className="text-teal">d</span></div>
                    <div className="text-[10px] uppercase tracking-wider text-white/40 mt-0.5">To Pass</div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* RIGHT — chart mockup */}
            <Reveal delay={0.3}>
              <div style={{ animation: "floatY 7s ease-in-out infinite" }}>
                <HeroChart />
              </div>
            </Reveal>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] uppercase text-white/50 flex flex-col items-center gap-2"
          style={{ opacity: scrollHintOpacity, transition: "opacity 0.3s", zIndex: 3 }}
        >
          <span>Scroll</span>
          <span
            style={{
              width: 1, height: 28,
              background: "linear-gradient(to bottom, rgba(45,212,191,0.8), transparent)",
              animation: "floatY 2s ease-in-out infinite",
            }}
          />
        </div>
      </section>

      {/* All sections below hero */}
      <div className="relative" style={{ zIndex: 10, background: "#07070A" }}>

        {/* CINEMATIC STATEMENT */}
        <section className="px-6 py-32" style={{ background: "#07070A" }}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-12 items-center">
            {/* LEFT */}
            <Reveal>
              <h2
                className="font-display leading-[0.95]"
                style={{ fontSize: "clamp(36px, 6vw, 70px)", fontWeight: 900, textAlign: "left" }}
              >
                <span className="text-white">ISN'T JUST </span>
                <span style={{ color: "#2DD4BF" }}>AN INDICATOR. </span>
                <span style={{ color: "rgba(255,255,255,0.1)" }}>IT'S YOUR EDGE IN THE MARKET.</span>
              </h2>
            </Reveal>

            {/* RIGHT — signal cards */}
            <Reveal delay={0.2}>
              <div className="flex flex-col gap-4">
                {/* Card 1: Live Signal */}
                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/50">
                    <span>XAUUSD · LIVE SIGNAL</span>
                    <span className="flex items-center gap-1.5">
                      <span style={{ width: 6, height: 6, borderRadius: 999, background: "#22C55E", animation: "livePulse 1.4s ease-in-out infinite" }} />
                      <span style={{ color: "#22C55E" }}>BUY</span>
                    </span>
                  </div>
                  <div className="text-white text-sm mt-3">
                    Entry: <span className="text-white/90">2,641.50</span> · TP: <span className="text-teal">2,668.00</span> · SL: <span className="text-white/60">2,632.00</span>
                  </div>
                  <svg viewBox="0 0 200 50" className="w-full mt-3" style={{ height: 50 }}>
                    <polyline
                      points="0,40 20,38 40,32 60,34 80,28 100,22 120,24 140,18 160,14 180,10 200,6"
                      fill="none" stroke="#2DD4BF" strokeWidth="1.5" strokeLinecap="round"
                    />
                    <polyline
                      points="0,40 20,38 40,32 60,34 80,28 100,22 120,24 140,18 160,14 180,10 200,6 200,50 0,50"
                      fill="rgba(45,212,191,0.1)" stroke="none"
                    />
                  </svg>
                </div>

                {/* Card 2: Accuracy */}
                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="font-display" style={{ fontSize: 48, fontWeight: 900, color: "#2DD4BF", lineHeight: 1 }}>93.7%</div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-2">Signal Accuracy</div>
                    </div>
                    <div className="flex items-end gap-1.5" style={{ height: 40 }}>
                      {[12, 18, 14, 28, 36].map((h, i) => (
                        <div key={i} style={{
                          width: 6, height: h,
                          background: i >= 2 ? "#2DD4BF" : "rgba(255,255,255,0.2)",
                          borderRadius: 2,
                        }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card 3: 24/7 */}
                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-display text-white" style={{ fontSize: 48, fontWeight: 900, lineHeight: 1 }}>24/7</div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-2">Automated Analysis</div>
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-teal">XAUUSD · 30 MIN</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Below both columns — funded journey text */}
          <div className="max-w-4xl mx-auto mt-24 text-center">
            <Reveal>
              <h3 className="font-display" style={{ fontSize: "clamp(24px, 3.6vw, 36px)", fontWeight: 700, lineHeight: 1.2 }}>
                Start your funded journey from a $5,000 account to a <span style={{ color: "#2DD4BF" }}>$500,000</span> account.
              </h3>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 text-white/55" style={{ fontSize: 16 }}>
                Start your journey with us and take consistent withdrawals from the prop firms.
              </p>
            </Reveal>
          </div>

          {/* Prop firm marquee */}
          <div className="mt-16">
            <div className="text-center text-teal" style={{ fontSize: 11, letterSpacing: "3px", textTransform: "uppercase" }}>
              Compatible with the world's top prop firms
            </div>
            <div className="relative overflow-hidden mt-6">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10"
                style={{ width: 120, background: "linear-gradient(to right, #07070A, transparent)" }}
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10"
                style={{ width: 120, background: "linear-gradient(to left, #07070A, transparent)" }}
              />
              <div className="flex items-center" style={{ animation: "tickerScroll 50s linear infinite", width: "max-content" }}>
                {[0, 1].map((rep) => (
                  <div key={rep} className="flex items-center shrink-0" style={{ gap: 16, paddingRight: 16 }}>
                    {PROP_FIRMS.map((f, i) => (
                      <span
                        key={i}
                        className="whitespace-nowrap rounded-full px-5 py-2"
                        style={{
                          fontSize: 13, fontWeight: 600, letterSpacing: "0.15em",
                          color: "rgba(255,255,255,0.55)",
                          textTransform: "uppercase",
                          border: "1px solid rgba(255,255,255,0.08)",
                          background: "rgba(255,255,255,0.02)",
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT SHOWCASE */}
        <ProductShowcase />

        {/* FUNDED */}
        <section className="px-6 py-24" style={{ background: "#07070A" }}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-x-12 gap-y-16 items-center">
            {/* LEFT */}
            <Reveal>
              <div>
                <div className="text-teal mb-4" style={{ fontSize: 14, fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase" }}>
                  Powered by Vortex Core Engine
                </div>
                <div className="font-display leading-[0.9]" style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 900 }}>
                  <div className="text-white">PASS YOUR FUNDED</div>
                  <div className="text-white">ACCOUNT</div>
                  <div style={{ color: "#2DD4BF" }}>IN 1 MONTH,</div>
                  <div style={{ color: "#22C55E" }}>GUARANTEED.</div>
                </div>
                <p className="text-white/60 mt-8 max-w-md text-sm">
                  Subscribe to our tool. Get high probability trades in XAUUSD.
                </p>

                {/* timeline */}
                <div className="mt-12 relative">
                  <div className="absolute left-5 right-5 top-5 h-px bg-gradient-to-r from-teal/60 via-teal/40 to-transparent" />
                  <div className="relative grid grid-cols-5 gap-2">
                    {steps.map((s) => (
                      <div key={s.n} className="flex flex-col items-center text-center">
                        <div className="w-10 h-10 rounded-full border-2 border-teal bg-[#07070A] text-teal flex items-center justify-center font-display text-sm z-10">
                          {s.n}
                        </div>
                        <div className="text-white/85 text-xs mt-3 leading-tight px-1">{s.label}</div>
                        <div className="text-[9px] uppercase tracking-wider text-teal/80 mt-2">{s.tag}</div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-white/45 mt-6" style={{ fontSize: 12 }}>
                    Works with all major prop firms
                  </div>
                </div>

                <div className="mt-8 text-sm text-white/60">
                  Total cost: <span className="text-white">~$42</span> + <span className="text-white">$27</span> ={" "}
                  <span className="text-teal font-semibold">~$69</span>
                </div>
              </div>
            </Reveal>

            {/* RIGHT — buy card (no money-back badge) */}
            <Reveal delay={0.2}>
              <div className="relative">
                <div
                  className="rounded-3xl p-8 relative overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(45,212,191,0.4)",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 30px 80px -30px rgba(45,212,191,0.4)",
                  }}
                >
                  <div className="text-xs uppercase tracking-[0.25em] text-teal">Vortex Core Engine</div>
                  <div className="font-display text-2xl mt-2">Your Funded Trading Edge</div>

                  <div className="mt-8 flex items-baseline gap-3">
                    <div className="font-display leading-none" style={{ fontSize: 100, fontWeight: 900, color: "#2DD4BF" }}>
                      <CountUp to={99} duration={1000} />
                    </div>
                    <div className="text-white/70 text-sm tracking-widest uppercase">AED/mo</div>
                  </div>
                  <div className="text-white/40 text-sm mt-2">~$27 USD · Cancel anytime</div>

                  <button
                    className="mt-8 w-full bg-teal text-black font-semibold rounded-full hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                    style={{ height: 56, fontSize: 14, letterSpacing: "0.1em" }}
                  >
                    BUY NOW <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="mt-8 grid grid-cols-2 gap-3">
                    {cardFeatures.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-white/80">
                        <Check className="w-4 h-4 text-teal shrink-0" /> {f}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-24 px-6" style={{ background: "#07070A" }}>
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <h2 className="font-display text-center leading-[0.95]" style={{ fontSize: "clamp(40px, 6vw, 60px)", fontWeight: 900 }}>
                SIMPLE <span style={{ color: "#2DD4BF" }}>PRICING.</span>
              </h2>
            </Reveal>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 h-full">
                  <div className="text-xs uppercase tracking-[0.3em] text-white/50">Monthly</div>
                  <div className="font-display text-6xl mt-4" style={{ fontWeight: 900 }}>
                    99 <span className="text-xl text-white/60 font-normal">AED</span>
                  </div>
                  <div className="text-white/50 text-sm mt-2">per month</div>
                  <ul className="mt-8 space-y-3">
                    {cardFeatures.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/80">
                        <Check className="w-4 h-4 text-teal" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full mt-10 border border-white/30 py-3 rounded-full text-sm hover:border-teal hover:text-teal transition-colors">
                    Choose Monthly
                  </button>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div
                  className="relative rounded-3xl p-10 h-full"
                  style={{
                    border: "2px solid #2DD4BF", background: "rgba(45,212,191,0.05)",
                    boxShadow: "0 30px 80px -30px rgba(45,212,191,0.55)",
                  }}
                >
                  <span className="absolute -top-3 right-6 bg-teal text-black text-[10px] tracking-widest font-bold px-3 py-1 rounded-full">SAVE 16%</span>
                  <div className="text-xs uppercase tracking-[0.3em] text-teal">Yearly</div>
                  <div className="font-display text-6xl mt-4" style={{ fontWeight: 900 }}>
                    999 <span className="text-xl text-white/60 font-normal">AED</span>
                  </div>
                  <div className="text-white/50 text-sm mt-2">per year</div>
                  <ul className="mt-8 space-y-3">
                    {cardFeatures.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-white/80">
                        <Check className="w-4 h-4 text-teal" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full mt-10 bg-teal text-black font-semibold py-3 rounded-full hover:scale-[1.02] transition-transform">
                    Choose Yearly
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Club 99 */}
            <Reveal delay={0.3}>
              <div className="mt-16 border-y border-teal/20 bg-teal/[0.04] py-10 px-6 rounded-2xl">
                <div className="text-center">
                  <div className="text-xs uppercase tracking-[0.3em] text-teal">Club 99</div>
                  <div className="font-display text-3xl mt-2">
                    <CountUp to={37} duration={1500} /> of 99 spots claimed
                  </div>
                </div>
                <div className="mt-6 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-teal rounded-full"
                    style={{ width: "37%", boxShadow: "0 0 12px rgba(45,212,191,0.7)" }}
                  />
                </div>
                <div className="text-center text-sm text-white/55 mt-4">
                  Next tier: <span className="text-white">Club 129</span> at 129 AED/month
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CLOSING — Gann quote */}
        <section className="py-32 px-6 text-center" style={{ background: "#07070A" }}>
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <div
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: 120,
                  color: "#2DD4BF",
                  opacity: 0.2,
                  lineHeight: 0.6,
                  marginBottom: 16,
                }}
              >
                &ldquo;
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p
                style={{
                  fontSize: 28, fontStyle: "italic",
                  color: "rgba(255,255,255,0.6)",
                  maxWidth: 800, margin: "0 auto",
                  lineHeight: 1.8,
                }}
              >
                Time is the most important factor in determining market movements and by studying the past records of averages or individual stocks you will be able to prove for yourself that history does repeat.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 text-teal" style={{ fontSize: 12, letterSpacing: "3px", textTransform: "uppercase" }}>
                — W.D. Gann
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex items-center justify-center gap-3 mt-12">
                <button className="bg-teal text-black font-semibold text-sm px-7 py-3 rounded-full hover:scale-105 transition-transform">GET STARTED</button>
                <button className="border border-white/30 text-white text-sm px-7 py-3 rounded-full hover:border-teal hover:text-teal transition-colors">CONTACT US</button>
              </div>
            </Reveal>
          </div>
        </section>

        <footer className="border-t border-white/10 px-6 py-8" style={{ background: "#07070A" }}>
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <img src="/gannalgo-logo.svg" alt="Gannalgo" style={{ height: 28 }} />
            <div className="flex items-center gap-6 text-white/60 text-sm">
              <a href="#" className="hover:text-teal">Product</a>
              <Link to="/learn/gann-theory" className="hover:text-teal">Learn</Link>
              <a href="#" className="hover:text-teal">Pricing</a>
              <Link to="/communities" className="hover:text-teal">Communities</Link>
              <a href="#" className="hover:text-teal">Contact</a>
              <a href="#" className="hover:text-teal">Terms</a>
            </div>
            <div className="flex items-center gap-4 text-white/60">
              <a href="#" aria-label="YouTube" className="hover:text-teal"><Youtube className="w-5 h-5" /></a>
              <a href="#" aria-label="Instagram" className="hover:text-teal"><Instagram className="w-5 h-5" /></a>
              <a href="#" aria-label="X" className="hover:text-teal text-sm font-bold">X</a>
              <a href="#" aria-label="Telegram" className="hover:text-teal"><Send className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="text-center text-xs text-white/30 mt-6">© 2026 Gannalgo. All rights reserved.</div>
        </footer>
      </div>
    </div>
  );
}
