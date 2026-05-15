import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export function ComingSoon({
  titleTop, titleBottom, blurb,
}: { titleTop: string; titleBottom: string; blurb: string }) {
  const fullTitle = `${titleTop} ${titleBottom}`;
  const [email, setEmail] = useState("");

  // Generate ~25 floating particles with deterministic random positions
  const particles = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${(i * 0.7) % 8}s`,
        duration: `${8 + ((i * 1.3) % 10)}s`,
        size: 2 + ((i * 3) % 3),
      })),
    []
  );

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-6 text-center overflow-hidden"
      style={{ background: "#07070A", color: "white" }}
    >
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {particles.map((p, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              bottom: "-10px",
              left: p.left,
              width: p.size,
              height: p.size,
              borderRadius: 999,
              background: "#2DD4BF",
              opacity: 0,
              animation: `particleFloat ${p.duration} linear ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Pulsing glow */}
      <div
        className="absolute pointer-events-none"
        aria-hidden="true"
        style={{
          width: 600, height: 600,
          borderRadius: "50%",
          background: "rgba(45,212,191,0.08)",
          filter: "blur(80px)",
          animation: "comingSoonPulse 3s ease-in-out infinite",
        }}
      />

      <div
        className="relative z-10 max-w-xl mx-auto flex flex-col items-center"
        style={{ animation: "comingSoonFadeIn 1.5s ease-out both" }}
      >
        <img src="/gannalgo-logo.svg" alt="Gannalgo" style={{ height: 50 }} />

        <div
          className="mt-12 text-white/55"
          style={{ fontSize: 20, fontWeight: 500, letterSpacing: "4px", textTransform: "uppercase" }}
        >
          {fullTitle}
        </div>

        <h1
          className="font-display mt-4"
          style={{
            fontSize: "clamp(60px, 12vw, 100px)",
            fontWeight: 900,
            textTransform: "uppercase",
            lineHeight: 1,
            background: "linear-gradient(135deg, #2DD4BF, #5EEAD4, #ffffff)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            letterSpacing: "-0.02em",
          }}
        >
          Coming Soon
        </h1>

        <p className="mt-8 italic" style={{ fontSize: 16, color: "rgba(255,255,255,0.4)" }}>
          Something extraordinary is being built.
        </p>

        <p className="mt-8 text-white/55" style={{ fontSize: 14 }}>
          {blurb}
        </p>

        <p className="mt-8 text-white/55" style={{ fontSize: 14 }}>
          Get notified when we launch
        </p>

        <form
          onSubmit={(e) => { e.preventDefault(); }}
          className="mt-4 flex items-center gap-2 w-full max-w-md"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 outline-none"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(45,212,191,0.5)",
              borderRadius: 12,
              color: "white",
              fontSize: 14,
            }}
          />
          <button
            type="submit"
            className="px-5 py-3 hover:scale-105 transition-transform"
            style={{
              background: "#2DD4BF",
              color: "#07070A",
              borderRadius: 12,
              fontSize: 14,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Notify Me →
          </button>
        </form>

        <Link to="/" className="mt-10 text-white/50 hover:text-teal" style={{ fontSize: 12 }}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
