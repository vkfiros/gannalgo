import { useMemo } from "react";

/**
 * Modern editorial hero background.
 * Layered gradient mesh + subtle grid + slow-drifting accents.
 * Same palette: teal #2DD4BF on near-black #07070A.
 */
export function HeroMotionBg() {
  const stars = useMemo(
    () =>
      Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 1.4 + 0.4,
        dur: Math.random() * 4 + 2,
        delay: Math.random() * 5,
      })),
    [],
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        background: "#07070A",
      }}
    >
      {/* Mesh gradient */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "70vw",
          height: "70vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(45,212,191,0.22), rgba(45,212,191,0) 60%)",
          filter: "blur(80px)",
          animation: "blobDrift 22s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-30%",
          right: "-15%",
          width: "75vw",
          height: "75vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(45,212,191,0.16), rgba(45,212,191,0) 60%)",
          filter: "blur(90px)",
          animation: "blobDrift 28s ease-in-out -10s infinite reverse",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          width: "60vw",
          height: "60vw",
          marginLeft: "-30vw",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.04), transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Fine grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />

      {/* Stars */}
      {stars.map((s) => (
        <span
          key={s.id}
          style={{
            position: "absolute",
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "white",
            opacity: 0.5,
            animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}

      {/* Bottom fade into page */}
      <div
        style={{
          position: "absolute",
          left: 0, right: 0, bottom: 0,
          height: "30%",
          background: "linear-gradient(to bottom, transparent, #07070A)",
        }}
      />
    </div>
  );
}
