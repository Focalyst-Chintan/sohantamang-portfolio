import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";

export const metadata: Metadata = {
  title: "Research — Sohan Tamang",
  description:
    "Active systematic reviews, EAN membership, medical conferences, and certifications.",
};

export default function ResearchPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <span className="font-doto text-xs tracking-[0.14em] uppercase text-[#E61E32]">
          02 / Research
        </span>
        <h1 className="mt-3 font-doto text-3xl font-bold tracking-[0.1em] uppercase sm:text-4xl">
          Research &amp; Certifications
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#000000]/75">
          Active systematic review details, EAN Student Membership, medical
          conferences, and the filterable certifications vault are scheduled for
          Phase 2.
        </p>
        <div className="mt-8">
          <KnowMoreButton href="/" label="Back to Home" />
        </div>
      </section>
    </SiteShell>
  );
}
