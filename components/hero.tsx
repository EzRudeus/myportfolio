import { ArrowDown, Terminal } from "lucide-react";
import { heroContent } from "@/lib/site-data";

export function Hero() {
  return (
    <section className="section-divider bg-[radial-gradient(ellipse_at_75%_50%,#11372c88,transparent_52%)]">
      <div className="section-shell grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 py-6 sm:grid-cols-[1.35fr_1fr] sm:gap-6 sm:py-8 lg:py-10">
        <div className="contents sm:block">
          <p className="col-span-2 flex items-center gap-2 text-xs tracking-wide text-[var(--mint)]">
            <Terminal size={18} /> {heroContent.eyebrow}
          </p>
          <h1 className="col-span-2 font-display text-[clamp(1rem,6.5vw,2.6rem)] leading-[1.4] tracking-tight sm:mt-4 sm:text-[min(3.25vw,2.35rem)] sm:leading-[1.35]">
            {(heroContent.titleLines ?? [heroContent.title]).map(line => (
              <span key={line} className="block last:text-[var(--mint)]">{line}</span>
            ))}
          </h1>
          <p className="col-span-2 max-w-lg text-[13px] leading-[1.65] text-muted sm:mt-4 sm:text-sm lg:text-base">{heroContent.description}</p>
          <div className="sm:mt-4">
            <a href="#projects" className="pixel-button">
              {heroContent.secondaryCtaLabel} <ArrowDown size={14} />
            </a>
          </div>
        </div>

        <svg aria-hidden="true" viewBox="0 0 112 94" shapeRendering="crispEdges" className="mx-auto w-[clamp(5.25rem,25vw,7rem)] sm:w-full sm:max-w-72 lg:max-w-[23rem]">
          <defs>
            <pattern id="scan" width="1" height="2" patternUnits="userSpaceOnUse">
              <path stroke="#000" opacity=".24" d="M0 0h1"/>
            </pattern>
          </defs>
          <path fill="#061411" d="M9 83h94v5H9z"/>
          <path fill="#627e78" d="M28 9h60v4h4v51h-4v4H28z"/>
          <path fill="#adc4bb" d="M20 9h58v3h4v53h-4v3H20v-3h-4V12h4z"/>
          <path stroke="#e3fff1" strokeWidth="2" d="M20 10h58M17 13v50"/>
          <path fill="#27423d" d="M22 16h54v40H22zM24 60h14v3H24zM50 68h18v6H36v-6z"/>
          <path fill="#09221e" d="M25 19h48v34H25z"/>
          <path stroke="#98ffd0" strokeWidth="3" fill="none" d="M39 28l-8 8 8 8m20-16 8 8-8 8M52 25l-7 22"/>
          <path fill="url(#scan)" d="M25 19h48v34H25z"/>
          <path fill="#8affbc" d="M68 60h6v3h-6z"/>
          <path fill="#58776e" d="M15 74h65v4h4v7H11v-7h4zM88 78h9v2h3v5H87z"/>
          <path fill="#d2e9df" d="M15 73h65v4h4v4H11v-4h4zM89 77h8v2h2v3H87v-3h2z"/>
          <path stroke="#53726b" strokeDasharray="4 2" strokeWidth="2" d="M18 76h59M16 79h62"/>
          <path fill="#9affcb" d="M4 24h3v-3h2v3h3v2H9v3H7v-3H4zM98 48h4v-4h2v4h4v2h-4v4h-2v-4h-4zM98 16h2v2h-2zM6 63h2v2H6z"/>
        </svg>
      </div>
    </section>
  );
}

