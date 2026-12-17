export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="hidden sm:block">
        <p className="pixel-kicker">{eyebrow}</p>
      </div>
      <h2 className="font-display text-[clamp(.82rem,2.2vw,1.15rem)] leading-[1.4] tracking-[.035em] uppercase">
        <span className="sm:hidden">{eyebrow}</span>
        <span className="hidden sm:inline">{title}</span>
      </h2>
    </div>
  );
}
