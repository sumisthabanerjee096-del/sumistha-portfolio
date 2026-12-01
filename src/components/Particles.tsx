import { useEffect, useRef } from "react";
import { cssVar, isMobile, reduced } from "../lib/motion";

export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const dpr = 1;
    const N = isMobile() ? 40 : 90;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 2 - 1,
      c: Math.floor(Math.random() * 3),
    }));
    const cols = [cssVar("--color-primary"), cssVar("--color-secondary"), cssVar("--color-accent")];
    let w = 0, h = 0, raf = 0, t = 0, sy = 0;
    const resize = () => {
      w = c.parentElement!.clientWidth; h = c.parentElement!.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      c.style.width = "100%"; c.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const a = t * 0.0002 + sy * 0.0004;
      const cos = Math.cos(a), sin = Math.sin(a);
      for (const p of pts) {
        const x = p.x * cos - p.z * sin;
        const z = p.x * sin + p.z * cos;
        const s = 1 / (2.2 - z);
        ctx.globalAlpha = 0.18 + 0.22 * (z + 1) / 2;
        ctx.fillStyle = cols[p.c];
        ctx.beginPath();
        ctx.arc(w / 2 + x * s * w * 0.9, h / 2 + p.y * s * h * 0.9, 1 + 2.2 * s, 0, 6.283);
        ctx.fill();
      }
    };
    const loop = (ms: number) => { t = ms; draw(); raf = requestAnimationFrame(loop); };
    const onScroll = () => { sy = scrollY; if (reduced()) draw(); };
    resize(); draw();
    addEventListener("resize", resize);
    const ro = new ResizeObserver(resize); ro.observe(c.parentElement!);
    addEventListener("scroll", onScroll, { passive: true });
    if (!reduced()) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <canvas ref={ref} className="absolute inset-0 block opacity-60" />
    </div>
  );
}
