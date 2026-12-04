import { Hero } from "@/components/sections/Hero";
import { Strengths } from "@/components/sections/Strengths";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Strengths />
      <Experience />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
