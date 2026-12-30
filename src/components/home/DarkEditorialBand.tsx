"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type {
  ConferenceEntry,
  ProfessionalMembership,
  ResearchStudy,
} from "@/data/research";
import type { HackathonMilestone } from "@/data/hackathons";
import type { EducationEntry } from "@/data/profile";
import {
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  ScrollReveal,
} from "@/components/motion/MotionPrimitives";

interface DarkEditorialBandProps {
  activeStudy: ResearchStudy;
  eanMembership: ProfessionalMembership;
  hackathons: HackathonMilestone[];
  perizia: ConferenceEntry;
  maldaSchool: EducationEntry;
}

export function DarkEditorialBand({
  activeStudy,
  eanMembership,
  hackathons,
  perizia,
  maldaSchool,
}: DarkEditorialBandProps) {
  const prefersReduced = useReducedMotion();

  const milestoneRows = [
    ...hackathons.map((item) => ({
      id: item.id,
      title: item.title,
      summary: item.summary,
      badge: item.subtitle,
    })),
    {
      id: perizia.id,
      title: perizia.title,
      summary: perizia.details,
      badge: perizia.role,
    },
    {
      id: "malda-zilla-school",
      title: maldaSchool.institution,
      summary: maldaSchool.highlights?.join(" · ") ?? "",
      badge: "Board Distinctions",
    },
  ];

  return (
    <section className="bg-[#000000] text-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        {/* Band Header (Split White & Crimson) */}
        <ScrollReveal className="border-b border-[#333333] pb-8">
          <h2 className="font-doto text-3xl font-extrabold leading-[1.08] tracking-[0.04em] uppercase sm:text-5xl">
            <span className="text-[#FFFFFF]">RESEARCH &amp; </span>
            <span className="text-[#E61E32]">RECOGNITION</span>
          </h2>
        </ScrollReveal>

        {/* Academic & Research Focus Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Card 1: Active Systematic Review */}
          <ScrollReveal delay={0.05}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#333333] bg-[#0A0A0A] p-6 sm:p-8">
              <div>
                <span
                  aria-hidden="true"
                  className="block font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32] mb-3"
                >
                  {"///"}
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3]">
                    Systematic Review · {activeStudy.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E61E32] px-2.5 py-0.5 font-doto text-[10px] font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                    />
                    IN PROGRESS
                  </span>
                </div>

                <h3 className="mt-5 font-garamond text-xl leading-snug font-semibold text-[#FFFFFF] sm:text-2xl">
                  {activeStudy.title}
                </h3>

                <p className="mt-3 font-garamond text-base leading-relaxed text-[#B3B3B3]">
                  {activeStudy.note}
                </p>
              </div>
            </article>
          </ScrollReveal>

          {/* Card 2: EAN Student Membership */}
          <ScrollReveal delay={0.12}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#333333] bg-[#0A0A0A] p-6 sm:p-8">
              <div>
                <span
                  aria-hidden="true"
                  className="block font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32] mb-3"
                >
                  {"///"}
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3]">
                    Professional Membership
                  </span>
                  <span className="font-doto text-[11px] tracking-[0.1em] uppercase text-[#FFFFFF]">
                    Ref: {eanMembership.reference}
                  </span>
                </div>

                <h3 className="mt-5 font-garamond text-xl leading-snug font-semibold text-[#FFFFFF] sm:text-2xl">
                  {eanMembership.organization} ({eanMembership.shortName})
                </h3>

                <p className="mt-2 font-doto text-xs tracking-[0.1em] uppercase text-[#E61E32]">
                  Student Member
                </p>

                <p className="mt-3 font-garamond text-base leading-relaxed text-[#B3B3B3]">
                  {eanMembership.validity}
                </p>
              </div>
            </article>
          </ScrollReveal>
        </div>

        <div className="mt-7">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#FFFFFF] underline decoration-[#B3B3B3]/50 underline-offset-4 transition-colors duration-200 hover:decoration-[#E61E32]"
          >
            View research, conferences &amp; certifications →
          </Link>
        </div>

        {/* Interactive Milestones List */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="font-doto text-sm font-bold tracking-[0.14em] uppercase text-[#B3B3B3]">
              Selected Milestones
            </h3>
            <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3]/60">
              {milestoneRows.length} Entries
            </span>
          </div>

          <ul className="divide-y divide-[#333333] border-y border-[#333333]">
            {milestoneRows.map((row, idx) => (
              <motion.li
                key={row.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={EDITORIAL_VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.3),
                  ease: EDITORIAL_EASE,
                }}
                whileHover={prefersReduced ? undefined : { x: 6 }}
                className="group flex flex-col gap-1.5 border-l-2 border-transparent py-5 pl-0 transition-all duration-200 hover:border-[#E61E32] hover:pl-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div className="min-w-0">
                  <p className="font-garamond text-xl font-medium text-[#FFFFFF]">
                    {row.title}
                  </p>
                  <p className="mt-1 font-garamond text-base leading-relaxed text-[#B3B3B3]">
                    {row.summary}
                  </p>
                </div>
                <span className="shrink-0 font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3] transition-colors duration-200 group-hover:text-[#E61E32]">
                  {row.badge}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
