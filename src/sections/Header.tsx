import { useEffect, useState } from "react";

const LINKS = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setHidden(y > last && y > 120);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-(--border) backdrop-blur-md transition-transform duration-500 ease-out"
      style={{ transform: hidden ? "translateY(-100%)" : "none", background: "color-mix(in srgb, var(--color-bg) 85%, transparent)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-bold text-(--color-primary)">SB</a>
        <nav className="flex gap-4 sm:gap-7">
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              data-active={active === id}
              className={`link-u hidden text-[11px] uppercase tracking-[0.2em] transition-colors duration-500 sm:block ${
                active === id ? "text-(--color-primary)" : "text-(--text-muted)"
              } hover:text-(--color-primary)`}
            >
              {label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary !px-4 !py-2 sm:hidden">Contact</a>
        </nav>
      </div>
    </header>
  );
}
