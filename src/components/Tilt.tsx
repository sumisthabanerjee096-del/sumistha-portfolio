import { useRef, type ReactNode } from "react";
import { finePointer, reduced } from "../lib/motion";

export default function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = (e: React.PointerEvent) => {
    if (!finePointer() || reduced() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) translateY(-8px) rotateX(${-py * 8}deg) rotateY(${px * 10}deg)`;
  };
  const off = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} onPointerMove={on} onPointerLeave={off} className={`tilt ${className}`}>
      {children}
    </div>
  );
}
