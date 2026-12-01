import { useEffect, useState, lazy, Suspense } from "react";
import { motion } from "motion/react";
import { reduced } from "../lib/motion";

const Hero3D = lazy(() => import("../components/Hero3D"));
const TAGLINE = "Turning raw data into clear, useful decisions.";

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  const [n, setN] = useState(reduced() ? TAGLINE.length : 0);
  useEffect(() => {
    if (reduced()) return;
    const start = setTimeout(() => {
      const id = setInterval(() => setN((v) => (v >= TAGLINE.length ? (clearInterval(id), v) : v + 1)), 45);
    }, 900);
    return () => clearTimeout(start);
  }, []);
  return (
    <motion.section
      id="top"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      className="relative z-10 flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
        <div>
          <motion.div variants={item} className="text-[13px] uppercase tracking-[0.28em] text-(--color-primary)">
            Aspiring Data Analyst
          </motion.div>
          <motion.h1
            variants={item}
            className="font-display mt-3 text-6xl font-semibold leading-[0.95] sm:text-7xl lg:text-8xl"
          >
            Sumistha
            <br />
            <em className="font-medium italic text-(--color-primary)">Banerjee</em>
          </motion.h1>
          <motion.p variants={item} className="font-display mt-6 min-h-[3.5rem] max-w-md text-xl italic text-(--text-muted) sm:text-2xl">
            {TAGLINE.slice(0, n)}
            <span className="caret" aria-hidden />
          </motion.p>
          <motion.p variants={item} className="mt-3 text-sm text-(--text-muted)">
            BCA Honours student · Techno India University, Kolkata
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-ghost">Get In Touch</a>
            <a href="https://github.com/sumisthabanerjee096-del" target="_blank" rel="noreferrer" className="btn btn-ghost">GitHub</a>
          </motion.div>
        </div>

        <motion.div variants={item} className="relative mx-auto h-[420px] w-full max-w-[480px] sm:h-[500px]">
          <Suspense fallback={null}>
            <Hero3D />
          </Suspense>
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="/img/sumistha.jpg"
              alt="Portrait of Sumistha Banerjee"
              width={260}
              height={325}
              className="relative z-10 h-[300px] w-[240px] rounded-t-[120px] rounded-b-xl border border-(--border) object-cover shadow-[0_30px_60px_var(--glow)] sm:h-[340px] sm:w-[270px]"
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
