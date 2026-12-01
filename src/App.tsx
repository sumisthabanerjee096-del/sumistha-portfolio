import { lazy, Suspense } from "react";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Cursor from "./components/Cursor";

const Particles = lazy(() => import("./components/Particles"));

export default function App() {
  return (
    <main className="relative overflow-x-clip bg-(--color-bg) text-(--color-text)">
      <Suspense fallback={null}>
        <Particles />
      </Suspense>
      <Cursor />
      <Header />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
  );
}
