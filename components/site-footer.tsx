import { CopyDiscord } from "./copy-discord";
import Image from "next/image";

import { BrandMark } from "@/components/brand-mark";
import { siteRoutes, brandContent, contactDetails, navLinks, socialLinks } from "@/lib/site-data";

export function SiteFooter() {
  const discord = contactDetails.methods.find(item => item.icon === "discord");
  return (
    <footer className="py-4">
      <div className="section-shell">
        <div className="flex items-center justify-between gap-2">
          <a href={siteRoutes.home} className="flex min-h-11 items-center gap-2.5">
            <BrandMark className="size-8" />
            <span className="font-display text-[0.68rem] tracking-wide">
              {brandContent.name}
            </span>
          </a>
          <nav aria-label="Footer" className="hidden gap-5 sm:flex lg:gap-8">
            {navLinks.map(link => (
              <a key={link.href} href={link.href}
                className="flex min-h-11 items-center text-xs text-muted hover:text-[var(--mint)]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-1">
            {socialLinks.map(link => link.label === "Discord" && discord ? (
              <CopyDiscord key={link.label} iconOnly username={discord.value.replace(/^@/, "")} icon={link.icon} />
            ) : (
              <a key={link.label} href={link.href} target={link.href.startsWith("/") ? undefined : "_blank"} rel="noreferrer"
                aria-label={link.label}
                className="grid size-11 place-items-center rounded-lg hover:bg-white/10">
                <Image src={link.icon} alt="" width={16} height={16} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-muted sm:text-xs">
          <p>© {new Date().getFullYear()} {brandContent.copyrightLabel}</p>
          {contactDetails.email && <a href={`mailto:${contactDetails.email}`} className="hidden hover:text-[var(--mint)] sm:block">
            {contactDetails.email}
          </a>}
        </div>
      </div>
    </footer>
  );
}

