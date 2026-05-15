import { createFileRoute, Link } from "@tanstack/react-router";
import { Youtube, Instagram, Send } from "lucide-react";

export const Route = createFileRoute("/communities")({
  head: () => ({
    meta: [
      { title: "Communities — GannAlgo" },
      { name: "description", content: "Join 12,000+ traders using GannAlgo. Free WhatsApp community." },
    ],
  }),
  component: Communities,
});

function Communities() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 text-center" style={{ background: "#07070A", color: "white" }}>
      <div className="max-w-xl mx-auto flex flex-col items-center">
        <img src="/gannalgo-logo.svg" alt="Gannalgo" style={{ height: 60 }} />
        <div className="font-display mt-10 text-white/55" style={{ fontSize: 40, fontWeight: 700, textTransform: "uppercase", lineHeight: 1.05 }}>
          JOIN THE
        </div>
        <h1 className="font-display" style={{ fontSize: 48, fontWeight: 900, textTransform: "uppercase", color: "#2DD4BF", lineHeight: 1.05 }}>
          GANNALGO COMMUNITY
        </h1>
        <div className="mt-4 text-white" style={{ fontSize: 24, fontWeight: 600 }}>It's Free.</div>
        <p className="mt-6 text-white/60" style={{ fontSize: 14, maxWidth: 500 }}>
          Connect with 12,000+ traders using GannAlgo. Share setups, get support, and grow together.
        </p>
        <a
          href="https://chat.whatsapp.com/"
          target="_blank" rel="noopener noreferrer"
          className="mt-8 inline-block transition-shadow"
          style={{
            background: "#25D366", color: "white",
            fontSize: 16, fontWeight: 700,
            padding: "18px 48px", borderRadius: 14,
            maxWidth: 400, width: "100%",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 40px rgba(37,211,102,0.3)")}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          Join Free WhatsApp Community →
        </a>
        <div className="mt-10 text-white/50" style={{ fontSize: 12, letterSpacing: "1px", textTransform: "uppercase" }}>
          Also find us on:
        </div>
        <div className="mt-4 flex items-center gap-5 text-white/50">
          <a href="#" aria-label="Instagram" className="hover:text-teal"><Instagram className="w-5 h-5" /></a>
          <a href="#" aria-label="YouTube" className="hover:text-teal"><Youtube className="w-5 h-5" /></a>
          <a href="#" aria-label="X" className="hover:text-teal text-sm font-bold">X</a>
          <a href="#" aria-label="Telegram" className="hover:text-teal"><Send className="w-5 h-5" /></a>
        </div>
        <Link to="/" className="mt-10 text-white/50 hover:text-teal" style={{ fontSize: 12 }}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
