import type { CSSProperties, PropsWithChildren } from "react";

type RevealProps = PropsWithChildren<{
  className?: string;
  delay?: number;
}>;

export function Reveal({
  children,
  className,
  delay = 0,
}: RevealProps) {
  const style = {
    "--reveal-delay": `${delay}s`,
  } as CSSProperties;

  return (
    <div className={["reveal-block", className].filter(Boolean).join(" ")} style={style}>
      {children}
    </div>
  );
}
