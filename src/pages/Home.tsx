import { Hero } from "../sections/Hero";
import { Introduction } from "../sections/Introduction";
import { Work } from "../sections/Work";
import { About } from "../sections/About";
import { Process } from "../sections/Process";
import { Experience } from "../sections/Experience";
import { Certificates } from "../sections/Certificates";
import { Experiments } from "../sections/Experiments";
import { Contact } from "../sections/Contact";

export function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <Work />
      <About />
      <Process />
      <Experience />
      <Certificates />
      <Experiments />
      <Contact />
    </>
  );
}
