import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "../components/Reveal";
import { reduced } from "../lib/motion";

gsap.registerPlugin(ScrollTrigger);

const BULLETS = [
  "Worked on data analytics activities and practical assignments as part of a remote internship.",
  "Applied data analysis concepts to examine datasets and identify patterns and trends.",
  "Practised data cleaning, data preparation and exploratory data analysis to improve data quality.",
  "Used analytical tools and techniques to interpret data and generate meaningful insights.",
  "Developed practical understanding of data analysis workflows, problem-solving and presenting findings.",
];

export default function Experience() {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || !line.current || !wrap.current) return;
    const t = gsap.fromTo(
      line.current,
      { scaleY: 0 },
      { scaleY: 1, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top 70%", end: "bottom 60%", scrub: 0.4 } },
    );
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, []);
  return (
    <section id="experience" className="relative z-10 bg-(--color-surface) py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Experience</h2>
        </Reveal>
        <div ref={wrap} className="relative mt-10 pl-8">
          <div className="absolute bottom-0 left-[5px] top-1 w-px bg-(--border)" />
          <div ref={line} className="absolute bottom-0 left-[5px] top-1 w-px origin-top bg-(--color-primary)" />
          <span className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full bg-(--color-primary) shadow-[0_0_0_5px_var(--glow)]" />
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-bold">Data Analyst Intern</h3>
              <span className="text-xs uppercase tracking-[0.18em] text-(--color-primary)">Jan 2026 – Mar 2026</span>
            </div>
            <div className="mt-1 text-sm text-(--text-muted)">
              Infotact Solutions · Bengaluru, Karnataka, India · Remote
            </div>
            <ul className="mt-5 max-w-3xl space-y-3 text-[15px] leading-[1.7]">
              {BULLETS.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-(--color-secondary)" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
