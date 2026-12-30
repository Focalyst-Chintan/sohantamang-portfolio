"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type {
  ConferenceEntry,
  ProfessionalMembership,
  ResearchStudy,
} from "@/data/research";
import type {
  Certification,
  CertificationCategory,
} from "@/data/certifications";
import {
  EDITORIAL_EASE,
  MaskedReveal,
  ScrollReveal,
} from "@/components/motion/MotionPrimitives";

interface ResearchPageContentProps {
  studies: ResearchStudy[];
  memberships: ProfessionalMembership[];
  conferences: ConferenceEntry[];
  certifications: Certification[];
}

type FilterTab = "all" | CertificationCategory;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "medical", label: "MEDICAL" },
  { id: "tech", label: "TECH" },
  { id: "creative", label: "CREATIVE" },
];

export function ResearchPageContent({
  studies,
  memberships,
  conferences,
  certifications,
}: ResearchPageContentProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const prefersReduced = useReducedMotion();

  const filteredCerts =
    activeTab === "all"
      ? certifications
      : certifications.filter((c) => c.category === activeTab);

  const countByTab = (tab: FilterTab) =>
    tab === "all"
      ? certifications.length
      : certifications.filter((c) => c.category === tab).length;

  return (
    <>
      {/* Header Band (#FFFFFF Canvas) */}
      <section className="border-b border-[#B3B3B3]/60 bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <MaskedReveal>
            <h1 className="font-doto text-4xl font-extrabold leading-[1.04] tracking-[0.04em] uppercase sm:text-6xl">
              <span className="text-[#000000]">RESEARCH &amp; </span>
              <span className="text-[#E61E32]">CREDENTIALS</span>
            </h1>
          </MaskedReveal>

          <MaskedReveal delay={0.1}>
            <p className="mt-5 max-w-2xl font-garamond text-xl leading-[1.55] text-[#000000]/75 sm:text-2xl">
              Ongoing clinical AI research, memberships, workshops, and verified
              coursework.
            </p>
          </MaskedReveal>
        </div>
      </section>

      {/* Section A: Active Research (#FFFFFF Canvas) */}
      <section aria-labelledby="active-research-heading" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
            <h2
              id="active-research-heading"
              className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl"
            >
              ACTIVE RESEARCH
            </h2>
            <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#000000]/55">
              {studies.length} {studies.length === 1 ? "STUDY" : "STUDIES"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {studies.map((study, idx) => (
              <ScrollReveal key={study.id} delay={idx * 0.06}>
                <article className="rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 sm:p-10">
                  <span
                    aria-hidden="true"
                    className="mb-3 block font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32]"
                  >
                    {"///"}
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-doto text-[11px] font-bold tracking-[0.12em] uppercase text-[#000000]/70">
                        {study.domain}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[#B3B3B3]"
                      >
                        ·
                      </span>
                      <span className="font-doto text-[11px] font-bold tracking-[0.12em] uppercase text-[#000000]">
                        {study.role}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E61E32] bg-[#FFFFFF] px-3 py-1 font-doto text-[10px] font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                      />
                      {study.status.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="mt-5 max-w-4xl font-garamond text-2xl font-semibold leading-snug text-[#000000] sm:text-3xl">
                    {study.title}
                  </h3>

                  <p className="mt-4 max-w-2xl font-garamond text-[18px] leading-[1.65] text-[#000000]/75">
                    {study.note}
                  </p>

                  {study.doiUrl && (
                    <div className="mt-6">
                      <a
                        href={study.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:decoration-[#E61E32]"
                      >
                        Read Publication ↗
                      </a>
                    </div>
                  )}
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section B: Memberships & Medical Conferences (#000000 Full-Bleed Dark Band) */}
      <section
        aria-labelledby="memberships-heading"
        className="bg-[#000000] text-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <ScrollReveal className="border-b border-[#333333] pb-8">
            <span
              aria-hidden="true"
              className="mb-3 block font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32]"
            >
              {"///"}
            </span>
            <h2
              id="memberships-heading"
              className="font-doto text-3xl font-extrabold leading-[1.08] tracking-[0.04em] uppercase sm:text-5xl"
            >
              <span className="text-[#FFFFFF]">MEMBERSHIPS &amp; </span>
              <span className="text-[#E61E32]">CONFERENCES</span>
            </h2>
          </ScrollReveal>

          {/* Professional Memberships */}
          <div className="mt-10 grid grid-cols-1 gap-6">
            {memberships.map((membership, idx) => (
              <ScrollReveal key={membership.id} delay={idx * 0.06}>
                <article className="rounded-2xl border border-[#333333] bg-[#0A0A0A] p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#E61E32]">
                      {membership.title}
                    </span>
                    <span className="rounded-full border border-[#333333] bg-[#000000] px-3 py-1 font-doto text-[11px] tracking-[0.12em] uppercase text-[#FFFFFF]">
                      Ref: {membership.reference}
                    </span>
                  </div>

                  <h3 className="mt-4 font-garamond text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
                    {membership.organization} ({membership.shortName})
                  </h3>

                  <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#333333] pt-5 sm:grid-cols-2">
                    <div>
                      <p className="font-doto text-[10px] tracking-[0.14em] uppercase text-[#B3B3B3]/70">
                        Validity
                      </p>
                      <p className="mt-1 font-garamond text-lg text-[#FFFFFF]">
                        {membership.validity}
                      </p>
                    </div>
                    <div>
                      <p className="font-doto text-[10px] tracking-[0.14em] uppercase text-[#B3B3B3]/70">
                        Signatories
                      </p>
                      <p className="mt-1 font-garamond text-lg text-[#B3B3B3]">
                        {membership.signatories}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Conferences & Workshops Log */}
          <div className="mt-16">
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h3 className="font-doto text-sm font-bold tracking-[0.14em] uppercase text-[#B3B3B3]">
                Conferences &amp; Workshops
              </h3>
              <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3]/60">
                {conferences.length}{" "}
                {conferences.length === 1 ? "Entry" : "Entries"}
              </span>
            </div>

            <ul className="divide-y divide-[#333333] border-y border-[#333333]">
              {conferences.map((conf, idx) => (
                <ScrollReveal key={conf.id} delay={idx * 0.05}>
                  <li className="group border-l-2 border-transparent py-6 pl-0 transition-all duration-200 hover:border-[#E61E32] hover:pl-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                      <div>
                        <h4 className="font-garamond text-2xl font-semibold text-[#FFFFFF]">
                          {conf.title}
                        </h4>
                        <p className="mt-1 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                          {conf.role}
                        </p>
                      </div>
                      <span className="shrink-0 font-doto text-[11px] tracking-[0.14em] uppercase text-[#B3B3B3]">
                        {conf.year}
                      </span>
                    </div>
                    <p className="mt-3 max-w-3xl font-garamond text-[18px] leading-[1.65] text-[#B3B3B3]">
                      {conf.details}
                    </p>
                  </li>
                </ScrollReveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section C: Certifications Vault (#FFFFFF Canvas) */}
      <section
        aria-labelledby="certifications-heading"
        className="bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-6 border-b border-[#B3B3B3]/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="certifications-heading"
                className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl"
              >
                CERTIFICATIONS
              </h2>
              <p className="mt-2 font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#E61E32]">
                {certifications.length} VERIFIED CREDENTIALS
              </p>
            </div>

            {/* Animated Tab Filter Switcher */}
            <div
              role="tablist"
              aria-label="Filter certifications by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 py-2 font-doto text-[11px] font-bold tracking-[0.12em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer ${
                      isActive
                        ? "border-[#000000] text-[#FFFFFF]"
                        : "border-[#B3B3B3] bg-[#FFFFFF] text-[#000000]/75 hover:border-[#000000] hover:text-[#000000]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cert-tab-active-pill"
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 rounded-full bg-[#000000]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="inline-block h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                        />
                      )}
                      <span>{tab.label}</span>
                      <span
                        className={
                          isActive ? "text-[#B3B3B3]" : "text-[#000000]/45"
                        }
                      >
                        ({countByTab(tab.id)})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Certifications Grid */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 gap-4 md:grid-cols-2"
              >
                {filteredCerts.map((cert) => (
                  <article
                    key={cert.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-5 transition-colors duration-200 hover:border-[#000000] sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-doto text-[10px] font-bold tracking-[0.14em] uppercase text-[#E61E32]">
                          {cert.category}
                        </span>
                        <span className="font-doto text-[11px] tracking-[0.1em] uppercase text-[#000000]/60">
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="mt-3 font-garamond text-xl font-semibold leading-snug text-[#000000]">
                        {cert.title}
                      </h3>

                      <p className="mt-1.5 font-garamond text-base text-[#000000]/75">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[#B3B3B3]/45 pt-3">
                      <p className="font-doto text-[11px] tracking-[0.06em] text-[#000000]/70">
                        {cert.credentialNote}
                      </p>
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
