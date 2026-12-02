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
      <About />
      <Introduction />
      <Work />
      <Process />
      <Experience />
      <Certificates />
      <Experiments />
      <Contact />
    </>
  );
}
