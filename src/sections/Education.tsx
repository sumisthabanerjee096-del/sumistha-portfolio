import Reveal from "../components/Reveal";

const CERTS = [
  ["Deloitte – Data Analytics Job Simulation", "March 2026"],
  ["Introduction to SQL – Simplilearn SkillUP", "December 2025"],
  ["Data Analytics Essentials – Cisco Networking Academy", "July 2025"],
];

export default function Education() {
  return (
    <section id="education" className="relative z-10 py-20">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Education</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 border-t border-(--border) pt-5">
            <div className="text-xs uppercase tracking-[0.18em] text-(--color-primary)">2023 – 2027</div>
            <h3 className="font-display mt-2 text-xl font-bold">Bachelor of Computer Applications (Honours)</h3>
            <p className="mt-1 text-sm text-(--text-muted)">Techno India University, Kolkata · CGPA 8.5/10</p>
          </Reveal>
          <Reveal delay={0.18} className="mt-6 border-t border-(--border) pt-5">
            <div className="text-xs uppercase tracking-[0.18em] text-(--color-primary)">2021 – 2023</div>
            <h3 className="font-display mt-2 text-xl font-bold">Higher Secondary (Grade A+)</h3>
            <p className="mt-1 text-sm text-(--text-muted)">Chaipat High School</p>
          </Reveal>
        </div>
        <div>
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Certifications</h2>
          </Reveal>
          {CERTS.map(([t, d], i) => (
            <Reveal key={t} delay={0.1 + i * 0.08} className="mt-6 border-t border-(--border) pt-5 first:mt-8">
              <div className="text-xs uppercase tracking-[0.18em] text-(--color-primary)">{d}</div>
              <h3 className="mt-2 text-base font-medium">{t}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
