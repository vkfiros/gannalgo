import { useEffect, useRef } from "react";

type Props = {
  src: string;
  className?: string;
  style?: React.CSSProperties;
};

export function PlayOnceVideo({ src, className, style }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let stopped = false;
    const handleEnded = () => {
      stopped = true;
      v.pause();
      // hold last frame, prevent any restart
      try { v.currentTime = Math.max(0, v.duration - 0.05); } catch {}
    };
    v.addEventListener("ended", handleEnded);
    v.play().catch(() => {});
    const guard = setInterval(() => {
      if (stopped && !v.paused) v.pause();
    }, 500);
    return () => {
      v.removeEventListener("ended", handleEnded);
      clearInterval(guard);
    };
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      muted
      playsInline
      preload="auto"
      className={className}
      style={style}
    />
  );
}
