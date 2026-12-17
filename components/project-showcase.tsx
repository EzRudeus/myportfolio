import { caseStudies, sectionHeadings } from "@/lib/site-data";
import { AccordionSection } from "./accordion-section";

export function ProjectShowcase() {
  return (
    <AccordionSection id="projects" heading={sectionHeadings.work}
      rows={caseStudies.map(study => ({
        title: study.title,
        subtitle: study.client,
        body: study.summary,
        tags: study.metrics,
      }))}
    />
  );
}
