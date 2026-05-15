import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 2600);
    const t2 = setTimeout(() => setHidden(true), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (hidden) return null;
  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{
        zIndex: 9999,
        background: "#0A0A0A",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.6s ease-out",
        pointerEvents: fading ? "none" : "auto",
      }}
      aria-hidden
    >
      <img
        src="/gannalgo-logo.svg"
        alt=""
        style={{ height: 60, opacity: 0, animation: "fadeUp 0.8s ease-out 0.1s forwards" }}
      />
      <div
        style={{
          width: 200, height: 2, marginTop: 32,
          background: "rgba(255,255,255,0.08)", overflow: "hidden", borderRadius: 2,
        }}
      >
        <div
          style={{
            height: "100%", width: "100%", background: "#2DD4BF",
            transformOrigin: "left", transform: "scaleX(0)",
            animation: "loadBar 2.5s ease-out 0.2s forwards",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 18, fontSize: 11, letterSpacing: "0.3em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.5)",
          opacity: 0, animation: "fadeUp 0.6s ease-out 0.5s forwards",
        }}
      >
        Entering the market…
      </div>
    </div>
  );
}
