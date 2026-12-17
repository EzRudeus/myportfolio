import { faqItems, sectionHeadings } from "@/lib/site-data";
import { AccordionSection } from "./accordion-section";

export function FaqSection() {
  return (
    <AccordionSection id="faq" heading={sectionHeadings.faq}
      rows={faqItems.map(item => ({ title: item.question, body: item.answer }))}
    />
  );
}
