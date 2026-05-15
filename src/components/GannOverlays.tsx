const GANN_NUMBERS = [
  { n: 9, x: 8, y: 18, size: 18, dur: 22, delay: 0 },
  { n: 36, x: 22, y: 72, size: 16, dur: 26, delay: 2 },
  { n: 45, x: 72, y: 22, size: 22, dur: 18, delay: 4 },
  { n: 72, x: 88, y: 60, size: 14, dur: 28, delay: 1 },
  { n: 90, x: 12, y: 50, size: 20, dur: 24, delay: 6 },
  { n: 144, x: 60, y: 85, size: 18, dur: 20, delay: 3 },
  { n: 180, x: 80, y: 12, size: 16, dur: 30, delay: 5 },
  { n: 270, x: 35, y: 30, size: 24, dur: 17, delay: 7 },
  { n: 360, x: 50, y: 92, size: 18, dur: 25, delay: 2 },
];

const DOTS = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 53) % 100,
  y: (i * 37) % 100,
  size: 3 + (i % 3),
  dur: 8 + (i % 7),
  delay: (i * 0.7) % 6,
  dx: (i % 2 ? 1 : -1) * (10 + (i % 5) * 4),
  dy: (i % 3 ? 1 : -1) * (8 + (i % 4) * 5),
}));

export function GannOverlays() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ zIndex: 5 }}
      aria-hidden
    >
      {/* Concentric circles */}
      <svg
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        width="120vw"
        height="120vw"
        viewBox="-100 -100 200 200"
        style={{ width: "120vw", height: "120vw", maxWidth: "1600px", maxHeight: "1600px" }}
      >
        {[15, 30, 45, 60].map((r, i) => (
          <circle
            key={r}
            cx="0"
            cy="0"
            r={r}
            fill="none"
            stroke="rgba(45,212,191,0.05)"
            strokeWidth="0.2"
            style={{
              transformOrigin: "center",
              animation: `gannPulse ${10 + i * 3}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
      </svg>

      {/* Gann angle lines (8 directions from center) */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x2 = 50 + Math.cos(rad) * 100;
          const y2 = 50 + Math.sin(rad) * 100;
          return (
            <line
              key={deg}
              x1="50"
              y1="50"
              x2={x2}
              y2={y2}
              stroke="rgba(45,212,191,0.06)"
              strokeWidth="0.08"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      {/* Gann square of 9 spiral */}
      <svg
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        width="80vw"
        height="80vw"
        viewBox="-50 -50 100 100"
        style={{
          width: "80vw",
          height: "80vw",
          maxWidth: "1100px",
          maxHeight: "1100px",
          animation: "gannSpin 60s linear infinite",
        }}
      >
        <path
          d={(() => {
            // logarithmic / fibonacci-like spiral
            let d = "M 0 0";
            const steps = 720;
            const a = 0.5;
            const b = 0.18;
            for (let i = 0; i <= steps; i++) {
              const t = (i / 30) * Math.PI;
              const r = a * Math.exp(b * t);
              if (r > 50) break;
              const x = r * Math.cos(t);
              const y = r * Math.sin(t);
              d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
            }
            return d;
          })()}
          fill="none"
          stroke="rgba(45,212,191,0.08)"
          strokeWidth="0.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Golden ratio rectangle */}
      <div
        className="absolute hidden md:block"
        style={{
          left: "55%",
          top: "45%",
          width: "38vw",
          height: "calc(38vw / 1.618)",
          transform: "translate(-50%, -50%)",
          border: "1px solid rgba(45,212,191,0.04)",
          animation: "gannBreathe 20s ease-in-out infinite",
        }}
      />

      {/* GannAlgo logo watermark */}
      <img
        src="/gannalgo-logo.svg"
        alt=""
        className="absolute left-1/2 top-1/2"
        style={{
          width: 300,
          transform: "translate(-50%, -50%)",
          opacity: 0.03,
          animation: "gannLogoPulse 8s ease-in-out infinite",
        }}
      />

      {/* Floating Gann numbers */}
      <div className="absolute inset-0 hidden md:block font-display">
        {GANN_NUMBERS.map((g) => (
          <span
            key={g.n}
            className="absolute"
            style={{
              left: `${g.x}%`,
              top: `${g.y}%`,
              fontSize: g.size,
              color: "rgba(45,212,191,0.06)",
              animation: `gannDrift ${g.dur}s ease-in-out ${g.delay}s infinite`,
            }}
          >
            {g.n}
          </span>
        ))}
      </div>

      {/* Teal dot particles */}
      {DOTS.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={
            {
              left: `${d.x}%`,
              top: `${d.y}%`,
              width: d.size,
              height: d.size,
              backgroundColor: "rgba(45,212,191,0.15)",
              "--dx": `${d.dx}px`,
              "--dy": `${d.dy}px`,
              animation: `gannDot ${d.dur}s ease-in-out ${d.delay}s infinite`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
