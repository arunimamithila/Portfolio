import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { getProjectBySlug, projects } from "../lib/data/projects";
import { EditorialCaseStudy } from "../components/case-studies/EditorialCaseStudy";
import { BentoCaseStudy } from "../components/case-studies/BentoCaseStudy";
import { CinematicCaseStudy } from "../components/case-studies/CinematicCaseStudy";
import { BrutalistCaseStudy } from "../components/case-studies/BrutalistCaseStudy";
import { PixelCaseStudy } from "../components/case-studies/PixelCaseStudy";

/**
 * Each project declares a `caseStudyStyle`, and this is the only place
 * that decision fans out — five genuinely different page templates
 * sharing one Project shape, not one template with five colour schemes.
 */
export function CaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug ?? "");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  if (!project) return <Navigate to="/" replace />;

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];

  switch (project.caseStudyStyle) {
    case "bento":
      return <BentoCaseStudy project={project} next={next} />;
    case "cinematic":
      return <CinematicCaseStudy project={project} next={next} />;
    case "brutalist":
      return <BrutalistCaseStudy project={project} next={next} />;
    case "pixel":
      return <PixelCaseStudy project={project} next={next} />;
    case "editorial":
    default:
      return <EditorialCaseStudy project={project} next={next} />;
  }
}
