import { BrandMark } from "@/components/brand-mark";
import { siteRoutes, brandContent, navLinks } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050807]/95 backdrop-blur-md">
      <div className="section-shell flex min-h-[52px] items-center justify-between gap-2 sm:min-h-14">
        <a href={siteRoutes.home} aria-label={brandContent.shortName + " home"}
          className="flex min-h-11 items-center gap-1.5 font-display text-[11px] tracking-wide sm:gap-2 sm:text-sm">
          <BrandMark className="size-7 sm:size-8" />
          {brandContent.shortName}
        </a>
        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-6">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className="nav-link">{link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

