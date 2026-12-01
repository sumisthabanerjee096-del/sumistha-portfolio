import { useEffect, useRef } from "react";
import { finePointer, reduced } from "../lib/motion";

export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!finePointer() || reduced()) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => { x = e.pageX; y = e.pageY; };
    const tick = () => {
      cx += (x - cx) * 0.15; cy += (y - cy) * 0.15;
      if (el.current) el.current.style.transform = `translate3d(${cx - 100}px,${cy - 100}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); };
  }, []);
  if (!finePointer() || reduced()) return null;
  return (
    <div
      ref={el}
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-[5] h-[200px] w-[200px] rounded-full"
      style={{ background: "radial-gradient(circle, var(--glow) 0%, transparent 65%)", opacity: 0.55 }}
    />
  );
}
