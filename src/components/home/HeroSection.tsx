"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

function PosterRow({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.72,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [-8, 28]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] flex-col justify-between border-b border-[#B3B3B3]/60 bg-[#FFFFFF]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 pt-6 pb-7 sm:px-8 sm:pt-10 sm:pb-9 lg:pt-12">
        {/* ================= DESKTOP (md+) 3-ROW POSTER GRID ================= */}
        <div className="hidden md:flex flex-1 flex-col justify-center gap-5 lg:gap-7 py-4">
          {/* Row 1: HI, + [I AM] pill spanning to SOHAN */}
          <PosterRow delay={0.0}>
            <div className="flex items-center justify-between gap-4 lg:gap-6">
              <div className="flex items-center gap-3 lg:gap-4 shrink-0">
                <span
                  aria-hidden="true"
                  className="font-doto font-extrabold uppercase tracking-[0.02em] text-[#000000] leading-[0.9]"
                  style={{ fontSize: "clamp(3.5rem, 8.8vw, 8rem)" }}
                >
                  HI,
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 lg:w-14 bg-[#B3B3B3]"
                />
                <span className="inline-flex items-center rounded-full border border-[#B3B3B3] px-3.5 py-1.5 font-doto text-xs font-bold tracking-[0.16em] uppercase text-[#000000]">
                  I AM
                </span>
              </div>

              <span
                aria-hidden="true"
                className="hidden lg:block h-px flex-1 bg-[#B3B3B3]/50"
              />

              <span
                aria-hidden="true"
                className="font-doto font-extrabold uppercase tracking-[0.02em] text-[#000000] leading-[0.9] text-right"
                style={{ fontSize: "clamp(3.5rem, 8.8vw, 8rem)" }}
              >
                SOHAN
              </span>
            </div>
          </PosterRow>

          {/* Row 2: TAMANG  [ B&W Portrait Editorial Photo Block ] */}
          <PosterRow delay={0.08}>
            <div className="flex items-center justify-between gap-6 lg:gap-10">
              <h1
                aria-label={PROFILE.name}
                className="font-doto font-extrabold uppercase tracking-[0.02em] text-[#000000] leading-[0.9] shrink-0"
                style={{ fontSize: "clamp(3.5rem, 8.8vw, 8rem)" }}
              >
                <span className="sr-only">Sohan </span>
                TAMANG
              </h1>

              <div className="relative h-[180px] md:h-[220px] lg:h-[260px] aspect-[4/3] shrink-0 overflow-hidden rounded-xl border border-[#B3B3B3]/60 bg-[#F7F7F7]">
                <motion.div
                  style={prefersReduced ? undefined : { y: portraitY }}
                  className="relative h-full w-full scale-[1.08]"
                >
                  <Image
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    fill
                    priority
                    sizes="(min-width: 1024px) 360px, 280px"
                    className="object-cover object-top grayscale contrast-125"
                  />
                </motion.div>
              </div>
            </div>
          </PosterRow>

          {/* Row 3: Architectural Rule + Bold Upright THE MEDICAL TECHIE */}
          <PosterRow delay={0.16}>
            <div className="flex items-center justify-between gap-6 pt-1">
              <div className="hidden lg:flex items-center gap-3 flex-1">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[#E61E32]"
                />
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-[#B3B3B3]/70"
                />
              </div>

              <p
                className="font-garamond font-medium uppercase tracking-[0.04em] text-[#000000] leading-[0.95] text-right w-full lg:w-auto"
                style={{ fontSize: "clamp(2.25rem, 5vw, 4.75rem)" }}
              >
                {PROFILE.subtitle}
              </p>
            </div>
          </PosterRow>
        </div>

        {/* ================= MOBILE (< md) MAGAZINE COVER POSTER ================= */}
        <div className="flex md:hidden flex-1 flex-col justify-center gap-4 py-2">
          {/* Compact HI, + [I AM] row */}
          <PosterRow delay={0.0}>
            <div className="flex items-center gap-3">
              <span className="font-doto text-2xl font-extrabold uppercase tracking-[0.04em] text-[#000000] leading-none">
                HI,
              </span>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#B3B3B3]"
              />
              <span className="inline-flex items-center rounded-full border border-[#B3B3B3] px-3 py-1 font-doto text-[10px] font-bold tracking-[0.16em] uppercase text-[#000000]">
                I AM
              </span>
            </div>
          </PosterRow>

          {/* Bold Full-Width SOHAN TAMANG */}
          <PosterRow delay={0.08}>
            <h1
              className="font-doto font-extrabold uppercase tracking-[0.02em] text-[#000000] leading-[0.92]"
              style={{ fontSize: "clamp(2.6rem, 12vw, 3.8rem)" }}
            >
              SOHAN TAMANG
            </h1>
          </PosterRow>

          {/* Prominent Framed B&W Portrait */}
          <PosterRow delay={0.14}>
            <div className="relative w-full aspect-square max-h-[320px] overflow-hidden rounded-2xl border border-[#B3B3B3]/50 bg-[#F7F7F7]">
              <Image
                src={PROFILE.portrait}
                alt={PROFILE.name}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 340px"
                className="object-cover object-top grayscale contrast-125"
              />
            </div>
          </PosterRow>

          {/* Crisp Upright The Medical Techie */}
          <PosterRow delay={0.2}>
            <p className="font-garamond text-2xl sm:text-3xl font-normal tracking-[0.01em] text-[#000000]">
              {PROFILE.subtitle}
            </p>
          </PosterRow>
        </div>

        {/* ================= HERO BOTTOM STRIP (MOBILE & DESKTOP) ================= */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26, ease: EDITORIAL_EASE }}
          className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#B3B3B3]/60 pt-4"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label === "Email" ? undefined : "_blank"}
                rel={
                  social.label === "Email" ? undefined : "noopener noreferrer"
                }
                className="group relative py-1 font-doto text-xs font-semibold tracking-[0.14em] uppercase text-[#000000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E61E32]"
              >
                <span>{social.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-[#B3B3B3] transition-colors duration-200 group-hover:bg-[#E61E32]"
                />
              </a>
            ))}
          </div>

          <a
            href="#about"
            aria-label="Scroll to My Story"
            className="group inline-flex items-center gap-1.5 font-doto text-xs font-semibold tracking-[0.14em] uppercase text-[#000000]/75 transition-colors duration-200 hover:text-[#000000]"
          >
            <span>SCROLL</span>
            <span
              aria-hidden="true"
              className="text-[#E61E32] transition-transform duration-200 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
