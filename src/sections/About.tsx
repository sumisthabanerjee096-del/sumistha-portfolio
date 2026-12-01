import Reveal from "../components/Reveal";

export default function About() {
  return (
    <section id="about" className="relative z-10 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_2fr]">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold sm:text-5xl">About Me</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg leading-[1.85] text-(--color-text)">
            I'm a BCA Honours student at Techno India University with a growing passion for data analytics. During my
            remote internship at Infotact Solutions, I practised cleaning data, exploring it and turning what I found
            into clear insights. I work with SQL, Python, Excel and Power BI, and I love spotting the trends hiding
            inside a dataset. I'm looking for a Data Analyst role where I can keep learning and put my problem-solving
            to good use.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
