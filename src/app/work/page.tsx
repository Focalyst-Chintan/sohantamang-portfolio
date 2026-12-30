import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";

export const metadata: Metadata = {
  title: "Work — Sohan Tamang",
  description: "Ventures, products, hackathons, experience, and recognition.",
};

export default function WorkPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <span className="font-doto text-xs tracking-[0.14em] uppercase text-[#E61E32]">
          01 / Work
        </span>
        <h1 className="mt-3 font-doto text-3xl font-bold tracking-[0.1em] uppercase sm:text-4xl">
          Ventures &amp; Recognition
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#000000]/75">
          Full ventures, hackathons, and recognition showcase is scheduled for
          Phase 2. Meanwhile, explore selected ventures from the homepage.
        </p>
        <div className="mt-8">
          <KnowMoreButton href="/" label="Back to Home" />
        </div>
      </section>
    </SiteShell>
  );
}
