import { useEffect, useRef } from "react";
import { reduced } from "../lib/motion";

const CHIPS = ["SQL", "Python", "Power BI", "Excel"];

export default function Hero3D() {
  const cube = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const m = { x: 0, y: 0, cx: 0, cy: 0 };
    let raf = 0;
    const move = (e: PointerEvent) => {
      m.x = e.clientX / innerWidth - 0.5;
      m.y = e.clientY / innerHeight - 0.5;
    };
    const tick = (t: number) => {
      m.cx += (m.x - m.cx) * 0.06;
      m.cy += (m.y - m.cy) * 0.06;
      const auto = reduced() ? 25 : t * 0.012;
      const ry = auto + m.cx * 50 + scrollY * 0.15;
      const rx = -20 + m.cy * -40 + scrollY * 0.05;
      if (cube.current) cube.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      if (ring.current) ring.current.style.transform = `rotateX(${72 + m.cy * -16}deg) rotateZ(${m.cx * 20}deg)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move);
    if (!reduced()) raf = requestAnimationFrame(tick);
    else tick(0), cancelAnimationFrame(raf);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); };
  }, []);
  return (
    <div aria-hidden className="scene absolute inset-0 -z-0 scale-[0.62] sm:scale-90 md:scale-100">
      <div ref={ring} className="ring">
        <div className="orbit">
          {CHIPS.map((c, i) => (
            <span key={c} className="chip" style={{ transform: `rotateZ(${i * 90}deg) translateY(0)`, transformOrigin: "9px 194px" }}>
              <span className="sr-only">{c}</span>
            </span>
          ))}
        </div>
      </div>
      <div ref={cube} className="cube">
        {["f1", "f2", "f3", "f4", "f5", "f6"].map((f) => (
          <div key={f} className={`face ${f}`}>
            <i style={{ height: "35%" }} /><i style={{ height: "60%" }} /><i style={{ height: "45%" }} /><i style={{ height: "80%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
