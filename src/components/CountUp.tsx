import { useEffect, useRef, useState } from "react";

export function CountUp({
  to, duration = 2000, suffix = "", prefix = "", className, format,
}: {
  to: number; duration?: number; suffix?: string; prefix?: string;
  className?: string; format?: (n: number) => string;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(to * eased);
            if (t < 1) requestAnimationFrame(tick);
            else setVal(to);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);

  const display = format ? format(val) : Math.floor(val).toLocaleString("en-US");
  return <span ref={ref} className={className}>{prefix}{display}{suffix}</span>;
}
