"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Venture } from "@/data/ventures";
import type { HackathonMilestone } from "@/data/hackathons";
import type { EducationEntry } from "@/data/profile";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";
import {
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  MaskedReveal,
  ScrollReveal,
} from "@/components/motion/MotionPrimitives";

interface WorkPageContentProps {
  ventures: Venture[];
  hackathons: HackathonMilestone[];
  education: readonly EducationEntry[];
}

function ExternalArrowSmall() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function WorkPageContent({
  ventures,
  hackathons,
  education,
}: WorkPageContentProps) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Header Band (#FFFFFF Canvas) */}
      <section className="border-b border-[#B3B3B3]/60 bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <MaskedReveal>
            <h1 className="font-doto text-4xl font-extrabold leading-[1.04] tracking-[0.04em] uppercase sm:text-6xl">
              <span className="text-[#000000]">WORK &amp; </span>
              <span className="text-[#E61E32]">VENTURES</span>
            </h1>
          </MaskedReveal>

          <MaskedReveal delay={0.1}>
            <p className="mt-5 max-w-2xl font-garamond text-xl leading-[1.55] text-[#000000]/75 sm:text-2xl">
              Products I built, hackathons I competed in, and projects currently
              in motion.
            </p>
          </MaskedReveal>
        </div>
      </section>

      {/* Section A: Ventures & Products (#FFFFFF Canvas, 2-col desktop / 1-col mobile) */}
      <section
        aria-labelledby="ventures-heading"
        className="bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
            <h2
              id="ventures-heading"
              className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl"
            >
              VENTURES &amp; PRODUCTS
            </h2>
            <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#000000]/55">
              {ventures.length} PROJECTS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ventures.map((venture, idx) => {
              const isUpcoming = venture.status === "LAUNCHING 2027";
              const spanFull = isUpcoming && ventures.length % 2 === 1;

              return (
                <ScrollReveal
                  key={venture.id}
                  delay={Math.min(idx * 0.06, 0.24)}
                  className={spanFull ? "md:col-span-2" : ""}
                >
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 transition-colors duration-200 hover:border-[#000000] sm:p-8">
                    <div>
                      {/* Top Header: Trimmed Logo or Typographic Wordmark + Static Status Badge */}
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#B3B3B3]/50 pb-5">
                        {venture.logo ? (
                          <div>
                            <h3 className="sr-only">{venture.name}</h3>
                            <Image
                              src={venture.logo}
                              alt={venture.name}
                              width={440}
                              height={140}
                              className="h-14 sm:h-16 w-auto max-w-[220px] object-contain object-left grayscale contrast-125 mix-blend-multiply"
                            />
                          </div>
                        ) : (
                          <div>
                            <span
                              aria-hidden="true"
                              className="block font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32] mb-2"
                            >
                              {"///"}
                            </span>
                            <h3 className="font-doto text-2xl font-extrabold tracking-[0.06em] uppercase text-[#000000] sm:text-3xl">
                              {venture.name}
                            </h3>
                          </div>
                        )}

                        {isUpcoming && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E61E32] bg-[#FFFFFF] px-3 py-1 font-doto text-[10px] font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                            <span
                              aria-hidden="true"
                              className="inline-block h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                            />
                            LAUNCHING 2027
                          </span>
                        )}
                      </div>

                      {/* Role & Period */}
                      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-garamond text-lg font-semibold text-[#000000]">
                          {venture.role}
                        </p>
                        {venture.period && (
                          <p className="font-doto text-[11px] tracking-[0.08em] uppercase text-[#000000]/60">
                            {venture.period}
                          </p>
                        )}
                      </div>

                      {/* Description */}
                      <p className="mt-3 font-garamond text-[18px] leading-[1.65] text-[#000000]/85">
                        {venture.description}
                      </p>

                      {/* Stack / Focus Tags */}
                      {venture.stack && venture.stack.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {venture.stack.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#B3B3B3] bg-[#FFFFFF] px-3 py-1 font-doto text-[10px] font-semibold tracking-[0.08em] uppercase text-[#000000]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Direct External CTA + Optional Links Row (No Redundant Modals) */}
                    <div className="mt-7 border-t border-[#B3B3B3]/50 pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        {venture.primaryUrl && (
                          <KnowMoreButton
                            href={venture.primaryUrl}
                            external
                            label="Know More"
                            ariaLabel={`Know more about ${venture.name}`}
                          />
                        )}
                      </div>

                      {venture.directLinks && venture.directLinks.length > 0 && (
                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#B3B3B3]/35 pt-4">
                          {venture.directLinks.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex min-h-[44px] items-center gap-1.5 font-doto text-[11px] font-semibold tracking-[0.1em] uppercase text-[#000000]/80 underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:text-[#000000] hover:decoration-[#E61E32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
                            >
                              <span>{link.label}</span>
                              <ExternalArrowSmall />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section B: Hackathons, Experience & Recognition (Full-Bleed #000000 Dark Band) */}
      <section
        aria-labelledby="hackathons-heading"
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
              id="hackathons-heading"
              className="font-doto text-3xl font-extrabold leading-[1.08] tracking-[0.04em] uppercase sm:text-5xl"
            >
              <span className="text-[#FFFFFF]">HACKATHONS &amp; </span>
              <span className="text-[#E61E32]">RECOGNITION</span>
            </h2>
          </ScrollReveal>

          <ul className="mt-8 divide-y divide-[#333333] border-b border-[#333333]">
            {hackathons.map((item, idx) => {
              const activeVideos = (item.videos ?? []).filter((v) =>
                v.url.trim().startsWith("https://")
              );
              const hasVideoSlots = (item.videos?.length ?? 0) > 0;

              return (
                <motion.li
                  key={item.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={EDITORIAL_VIEWPORT}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.06, 0.28),
                    ease: EDITORIAL_EASE,
                  }}
                  className="group border-l-2 border-transparent py-7 pl-0 transition-all duration-200 hover:border-[#E61E32] hover:pl-4 sm:py-9"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <div>
                      <h3 className="font-garamond text-2xl font-semibold text-[#FFFFFF] sm:text-[26px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 font-doto text-[11px] tracking-[0.14em] uppercase text-[#B3B3B3]">
                      {item.date}
                    </span>
                  </div>

                  <p className="mt-4 max-w-3xl font-garamond text-[18px] leading-[1.68] text-[#B3B3B3]">
                    {item.details}
                  </p>

                  {/* Direct Project Action + Safe Video/Reel Pills */}
                  {(item.projectLink || hasVideoSlots) && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {item.projectLink && (
                        <a
                          href={item.projectLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#FFFFFF] pl-5 pr-3 py-2 font-doto text-xs font-bold tracking-wider uppercase text-[#000000] transition-colors duration-200 hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
                        >
                          <span>{item.projectLink.label}</span>
                          <span
                            aria-hidden="true"
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E61E32] text-[#FFFFFF] transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.25"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M7 17L17 7" />
                              <path d="M8 7h9v9" />
                            </svg>
                          </span>
                        </a>
                      )}

                      {activeVideos.length > 0 ? (
                        activeVideos.map((video) => (
                          <a
                            key={video.label}
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/reel inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B3B3B3]/60 px-4 py-2 font-doto text-[11px] font-bold tracking-[0.12em] uppercase text-[#FFFFFF] transition-colors duration-200 hover:border-[#E61E32] hover:bg-[#E61E32] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
                          >
                            <span>
                              Watch {video.label}
                            </span>
                            <ExternalArrowSmall />
                          </a>
                        ))
                      ) : hasVideoSlots ? (
                        <span className="inline-flex min-h-[44px] items-center rounded-full border border-[#333333] bg-[#0A0A0A] px-4 py-2 font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3]/80">
                          {(item.videos?.length ?? 0) > 1
                            ? "Instagram Reels (Links Pending)"
                            : "Instagram Reel (Link Pending)"}
                        </span>
                      ) : null}
                    </div>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Section C: Education (#FFFFFF Canvas, Strictly Evergreen) */}
      <section
        aria-labelledby="education-heading"
        className="bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
            <h2
              id="education-heading"
              className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl"
            >
              EDUCATION
            </h2>
          </div>

          <ul className="divide-y divide-[#B3B3B3]/60 border-b border-[#B3B3B3]/60">
            {education.map((entry, idx) => (
              <ScrollReveal key={entry.institution} delay={idx * 0.06}>
                <li className="py-6 sm:py-8">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <h3 className="font-garamond text-2xl font-semibold text-[#000000]">
                      {entry.institution}
                    </h3>
                    {!entry.highlights && (
                      <span className="shrink-0 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                        {entry.detail}
                      </span>
                    )}
                  </div>

                  {entry.highlights && entry.highlights.length > 0 && (
                    <p className="mt-2 font-garamond text-[18px] leading-[1.6] text-[#000000]/80">
                      {entry.highlights.join(" | ")}
                    </p>
                  )}
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
