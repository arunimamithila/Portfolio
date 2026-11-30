import { ResearchHero } from "../sections/ResearchHero";
import { ResearchInterests } from "../sections/ResearchInterests";
import { ResearchFeatured } from "../sections/ResearchFeatured";
import { Publications } from "../sections/Publications";
import { ResearchCredentials } from "../sections/ResearchCredentials";
import { Certificates } from "../sections/Certificates";
import { ResearchContact } from "../sections/ResearchContact";

export function Research() {
  return (
    <>
      <ResearchHero />
      <ResearchInterests />
      <ResearchFeatured />
      <Publications />
      <ResearchCredentials />
      <Certificates id="certificates" eyebrow="05 — Certificates" narrow />
      <ResearchContact />
    </>
  );
}
