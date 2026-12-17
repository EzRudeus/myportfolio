import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="section-divider py-20 sm:py-28">
        <div className="section-shell">
          <div className="max-w-2xl">
            <p className="pixel-kicker w-fit">404</p>
            <h1 className="mt-5 max-w-[12ch] font-display text-[clamp(1rem,5vw,2rem)] leading-[1.06] uppercase tracking-[0.04em] text-foreground">
              This page is off-grid.
            </h1>
            <p className="mt-4 max-w-[56ch] text-[0.82rem] leading-7 text-muted">
              The route is not available, moved, or no longer exposed publicly. Use the
              homepage to navigate the live portfolio sections.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/" className="pixel-button h-10 px-4 py-0">
                Back home
              </Link>
              <Link href="/#contact" className="pixel-button-secondary h-10 px-4 py-0">
                Open contact
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
