import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0" style={{ height: 2, zIndex: 10000, pointerEvents: "none" }}>
      <div
        style={{
          height: "100%", width: `${pct}%`,
          background: "linear-gradient(90deg, #14B8A6, #2DD4BF, #5EEAD4)",
          transition: "width 0.1s linear",
          boxShadow: "0 0 10px rgba(45,212,191,0.6)",
        }}
      />
    </div>
  );
}
