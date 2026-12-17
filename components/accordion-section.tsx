"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "./section-heading";

type Row = {
  title: string;
  subtitle?: string;
  body: string;
  tags?: string[];
};

export function AccordionSection({ id, heading, rows }: {
  id: string;
  heading: { eyebrow: string; title: string };
  rows: Row[];
}) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id={id} className="section-divider py-6 sm:py-8">
      <div className="section-shell">
        <SectionHeading {...heading} />
        <div className="mt-3 sm:mt-3 border-t border-white/15">
          {rows.map((row, index) => {
            const open = active === index;
            const panel = `${id}-panel-${index}`;
            return (
              <div key={row.title} className="fold" data-open={open}>
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={panel}
                    onClick={() => setActive(open ? null : index)}
                    className="fold-trigger">
                    <span aria-hidden="true" className="text-xs text-[var(--mint)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-semibold leading-5 sm:font-display sm:text-[11px] sm:font-normal sm:leading-6 lg:text-xs">
                      {row.title}
                    </span>
                    {row.subtitle && <span className="hidden text-xs text-muted md:block">{row.subtitle}</span>}
                    <span className="fold-icon"><Plus size={16} aria-hidden="true" /></span>
                  </button>
                </h3>
                <div id={panel} className="fold-panel" aria-hidden={!open} inert={!open}>
                  <div className="min-h-0 overflow-hidden">
                    <div className="max-w-3xl pb-4 pl-6 pr-2 sm:pb-5 sm:pl-11">
                      <p className="text-[13px] leading-[1.65] break-words text-muted sm:text-sm sm:leading-6">{row.body}</p>
                      {row.tags?.length ? (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {row.tags.map(tag => (
                            <li key={tag} className="rounded-md border border-emerald-200/15 bg-emerald-200/5 px-2 py-1 text-[.7rem] text-emerald-100">{tag}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
