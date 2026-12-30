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
        initial={{ y: 36, opacity: 0 }}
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

  const portraitY = useTransform(scrollYProgress, [0, 1], [-8, 26]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] flex-col justify-between border-b border-[#B3B3B3]/60 bg-[#FFFFFF]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 pt-6 pb-7 sm:px-8 sm:pt-10 sm:pb-9 lg:pt-12">
        {/* ================= DESKTOP (md+) CLEAN 3-ROW POSTER LAYOUT ================= */}
        <div className="hidden md:flex flex-1 flex-col justify-center gap-5 lg:gap-7 py-4">
          {/* Row 1: Left HI, and Right I'M SOHAN with open white space */}
          <PosterRow delay={0.0}>
            <div className="flex items-baseline justify-between gap-6">
              <span
                aria-hidden="true"
                className="font-doto font-extrabold uppercase tracking-[0.02em] text-[#000000] leading-[0.88]"
                style={{ fontSize: "clamp(3.2rem, 8vw, 7.5rem)" }}
              >
                HI,
              </span>

              <span
                aria-hidden="true"
                className="font-doto font-extrabold uppercase tracking-[0.02em] text-[#000000] leading-[0.88] text-right"
                style={{ fontSize: "clamp(3.2rem, 8vw, 7.5rem)" }}
              >
                I&apos;M SOHAN
              </span>
            </div>
          </PosterRow>

          {/* Row 2: Left TAMANG and Right B&W Portrait Editorial Frame */}
          <PosterRow delay={0.08}>
            <div className="flex items-center justify-between gap-6 lg:gap-10">
              <h1
                aria-label={PROFILE.name}
                className="font-doto font-extrabold uppercase tracking-[0.02em] text-[#000000] leading-[0.88] shrink-0"
                style={{ fontSize: "clamp(3.2rem, 8vw, 7.5rem)" }}
              >
                <span className="sr-only">Sohan </span>
                TAMANG
              </h1>

              <div className="relative h-[210px] lg:h-[260px] aspect-[4/3] shrink-0 overflow-hidden rounded-xl border border-[#B3B3B3]/60 bg-[#F7F7F7]">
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

          {/* Row 3: Swiss /// Mark + Bold Crimson Red THE MEDICAL TECHIE */}
          <PosterRow delay={0.16}>
            <div className="flex items-baseline justify-between gap-6 pt-1">
              <span
                aria-hidden="true"
                className="font-doto text-2xl lg:text-4xl font-extrabold tracking-[0.14em] text-[#000000] shrink-0"
              >
                {"///"}
              </span>

              <p
                className="font-doto font-extrabold uppercase tracking-[0.03em] text-[#E61E32] leading-[0.94] text-right"
                style={{ fontSize: "clamp(2rem, 4.9vw, 4.75rem)" }}
              >
                {PROFILE.subtitle}
              </p>
            </div>
          </PosterRow>
        </div>

        {/* ================= MOBILE (< md) POSTER STACK ================= */}
        <div className="flex md:hidden flex-1 flex-col justify-center gap-3.5 py-2">
          {/* Top line: HI, I'M */}
          <PosterRow delay={0.0}>
            <p className="font-doto text-xl font-extrabold uppercase tracking-[0.06em] text-[#000000] leading-none">
              HI, I&apos;M
            </p>
          </PosterRow>

          {/* Main display: SOHAN TAMANG */}
          <PosterRow delay={0.08}>
            <h1
              className="font-doto font-extrabold uppercase tracking-[0.02em] text-[#000000] leading-[0.9]"
              style={{ fontSize: "clamp(2.65rem, 12.2vw, 3.85rem)" }}
            >
              SOHAN TAMANG
            </h1>
          </PosterRow>

          {/* Prominent Framed B&W Portrait */}
          <PosterRow delay={0.14}>
            <div className="relative w-full aspect-[4/3] max-h-[290px] overflow-hidden rounded-xl border border-[#B3B3B3]/50 bg-[#F7F7F7]">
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

          {/* Bold Crimson Red THE MEDICAL TECHIE */}
          <PosterRow delay={0.2}>
            <p className="font-doto text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.04em] text-[#E61E32] leading-[1.02]">
              {PROFILE.subtitle}
            </p>
          </PosterRow>
        </div>

        {/* ================= HERO FOOTER STRIP ================= */}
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
            className="group inline-flex items-center gap-1.5 font-doto text-xs font-bold tracking-[0.14em] uppercase text-[#E61E32] transition-opacity duration-200 hover:opacity-80"
          >
            <span>SCROLL</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
