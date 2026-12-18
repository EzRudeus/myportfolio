import { getWebhookUrl } from "@/lib/inquiry-webhook";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { InquiryForm } from "@/components/inquiry-form";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brandContent, contactDetails, siteRoutes } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Inquiry",
  description:
    "Tell me about your project. I’m open to work on websites, Discord bots, and automation.",
  alternates: {
    canonical: `${brandContent.siteUrl}${siteRoutes.inquiry}`,
  },
};

export const dynamic = "force-dynamic";

export default function InquiryPage() {
  const canSubmit = Boolean(getWebhookUrl());
  return (
    <>
      <SiteHeader />
      <main className="pb-16 lg:pb-20">
        <section className="section-divider pt-14 pb-12 sm:pt-18 lg:pt-20">
          <div className="section-shell">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 text-[0.72rem] text-muted transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to contact
                </Link>
                <span className="pixel-kicker">Inquiry</span>
              </div>

              <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-14">
                <div>
                  <p className="font-display text-[0.56rem] uppercase tracking-[0.16em] text-white/52">
                    {brandContent.name}
                  </p>
                  <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(0.98rem,5vw,2rem)] leading-[1.06] tracking-[0.035em] uppercase text-foreground sm:tracking-[0.05em]">
                    What’s your idea?
                  </h1>
                  <p className="mt-5 max-w-2xl text-[0.8rem] leading-7 text-muted sm:text-[0.86rem] sm:leading-8">
                    Tell me what you need, add your budget or timeline if you have one, and include
                    your preferred way to stay in touch.
                  </p>

                  <div className="mt-8 grid gap-0">
                    {[
                      ["01", "Share the project scope"],
                      ["02", "Add your contact details"],
                      ["03", "Look out for my reply"],
                    ].map(([number, text]) => (
                      <div
                        key={number}
                        className="flex items-center gap-4 border-t border-white/8 py-3 first:border-t-0"
                      >
                        <span className="w-8 font-display text-[0.46rem] uppercase tracking-[0.16em] text-white/42">
                          {number}
                        </span>
                        <p className="text-[0.72rem] leading-6 text-white/82">{text}</p>
                      </div>
                    ))}
                  </div>

                </div>

                <div className="relative min-w-0">
                  <div className="pointer-events-none absolute bottom-6 left-0 top-2 hidden w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.03))] lg:left-4 lg:block" />
                  <div className="relative pl-0 lg:pl-10">
                    {canSubmit && <InquiryForm />}
                    <div className="mt-4 text-sm text-muted">
                      <p>{canSubmit ? "Prefer email?" : "Email me your project idea"}</p>
                      <a className="mt-2 inline-flex min-h-11 items-center rounded-lg bg-[var(--mint)] px-4 font-semibold text-black hover:brightness-90"
                        href={`mailto:${contactDetails.email}?subject=Project%20Inquiry`}>
                        {contactDetails.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}



