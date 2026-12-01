import Reveal from "../components/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 bg-(--color-surface) pb-10 pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
            Let's Work With Data
            <em className="mt-1 block font-medium italic text-(--color-primary)">Together</em>
          </h2>
          <div className="flex items-center gap-3.5 rounded-full border border-(--border) bg-(--color-bg) py-2 pl-2 pr-5">
            <img src="/img/sumistha.jpg" alt="Sumistha Banerjee" className="h-12 w-12 rounded-full object-cover object-top" />
            <div className="text-xs">
              <div className="font-medium">Open to Data Analyst roles</div>
              <div className="text-(--text-muted)">Internships &amp; entry-level</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="grid gap-10 border-t border-(--border) pt-8 sm:grid-cols-3">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-(--color-primary)">Get In Touch</div>
            <div className="mt-3.5 text-[15px] leading-[1.9]">
              sumisthabanerjee2022@gmail.com
              <br />
              +91 9635050554
            </div>
            <a href="mailto:sumisthabanerjee2022@gmail.com" className="btn btn-primary mt-6">Email Me</a>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-(--color-primary)">Location</div>
            <div className="mt-3.5 text-[15px]">Kolkata, India</div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-(--color-primary)">Follow</div>
            <div className="mt-3.5 flex flex-col items-start gap-1 text-[15px]">
              <a className="link-u hover:text-(--color-primary)" href="https://www.linkedin.com/in/sumisthabanerjee098" target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="link-u hover:text-(--color-primary)" href="https://github.com/sumisthabanerjee096-del" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </Reveal>
        <footer className="mt-10 flex flex-wrap justify-between gap-2 border-t border-(--border) pt-6 text-[10px] uppercase tracking-[0.15em] text-(--text-muted)">
          <span>© 2026 Sumistha Banerjee</span>
          <span>Data Analytics Portfolio</span>
        </footer>
      </div>
    </section>
  );
}
