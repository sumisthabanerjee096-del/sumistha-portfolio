import Reveal from "../components/Reveal";
import Tilt from "../components/Tilt";

const PROJECTS = [
  {
    title: "Flipkart Sales Analysis Dashboard",
    tech: ["Excel", "SQL", "Power BI"],
    link: "https://github.com/sumisthabanerjee096-del/Filpkart-sales-dashboard-Project",
    desc: "Cleaned and transformed sales data, then built an interactive Power BI dashboard tracking total sales, fulfillment types, delivery partner performance and courier status. Surfaced product category, size and state-wise shipment trends.",
  },
  {
    title: "Swiggy Restaurant Data Analysis",
    tech: ["Python", "Pandas", "Matplotlib"],
    link: "https://github.com/sumisthabanerjee096-del/Swiggy-Data-Analysis-Project",
    desc: "Cleaned restaurant data with Pandas and explored ratings, pricing, restaurant types and ordering modes. Created Matplotlib visualizations that communicate business-focused insights.",
  },
  {
    title: "End-to-End E-commerce Sales Analytics",
    tech: ["Python (Pandas)", "SQL (MySQL)", "Power BI"],
    link: "https://github.com/sumisthabanerjee096-del/End--to--End-Ecommerce-Sales-Analytics-Project",
    desc: "Analyzed an e-commerce dataset to uncover insights on sales, customer behavior and profitability, covering the full workflow: data cleaning, SQL analysis and an interactive dashboard.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Projects</h2>
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <Tilt className="h-full rounded border border-(--border) bg-(--color-surface) p-7">
                <div className="font-display text-sm text-(--color-primary)">0{i + 1}</div>
                <h3 className="font-display mt-2 text-2xl font-bold leading-tight">{p.title}</h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-(--text-muted)">{p.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="badge">{t}</span>
                  ))}
                </div>
                <a href={p.link} target="_blank" rel="noreferrer" className="link-u mt-6 inline-block text-[11px] uppercase tracking-[0.2em] text-(--color-primary)">
                  View on GitHub →
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
