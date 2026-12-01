import Reveal from "../components/Reveal";

const GROUPS = [
  ["Programming & Querying", ["SQL", "MySQL", "Python"]],
  ["Data Visualization", ["Power BI", "MS Excel", "Pivot Tables", "Dashboards", "Interactive Dashboard Creation", "Data Storytelling"]],
  ["Data Analysis", ["Data Cleaning", "Data Preparation", "Exploratory Data Analysis (EDA)", "Descriptive Statistics", "SQL Analysis", "Trend Analysis", "Sales Analytics", "Business Insights", "KPI Reporting"]],
  ["Python Libraries", ["Pandas", "NumPy", "Matplotlib", "Data Preprocessing"]],
  ["Soft Skills", ["Data Interpretation", "Problem Solving", "Analytical Thinking", "Communicating Insights"]],
] as const;

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 bg-(--color-surface) py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Skills</h2>
        </Reveal>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {GROUPS.map(([g, items], i) => (
            <Reveal key={g} delay={i * 0.08}>
              <div className="text-[11px] uppercase tracking-[0.2em] text-(--color-primary)">{g}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="badge">{s}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
