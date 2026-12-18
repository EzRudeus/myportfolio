import Image from "next/image";
import { brandContent } from "@/lib/site-data";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src={brandContent.logoImage}
      alt=""
      loading="eager"
      width={40}
      height={40}
      className={`shrink-0 rounded-full object-cover ring-1 ring-white/20 ${className}`}
    />
  );
}
