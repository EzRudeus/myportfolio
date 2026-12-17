import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Snake } from "./snake";

export const metadata: Metadata = {
  title: "Circuit Snake",
  description: "Play Circuit Snake with arrow keys, WASD, or swipe controls.",
  alternates: { canonical: "/game" },
};

export default function GamePage() {
  return (
    <>
      <SiteHeader />
      <main className="relative mx-auto w-full max-w-[680px] px-4 py-6 sm:py-8">
        <Snake />
      </main>
    </>
  );
}
