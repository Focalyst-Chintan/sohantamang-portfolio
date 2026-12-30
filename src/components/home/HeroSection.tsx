"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "@/data/profile";
import {
  EDITORIAL_EASE,
  MaskedReveal,
} from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] flex-col justify-between border-b border-[#B3B3B3]/60 bg-[#FFFFFF]"
    >
      {/* Top Poster Canvas */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 pt-6 pb-8 sm:px-8 sm:pt-10 sm:pb-10 lg:pt-12">
        {/* Massive Poster Wordmark + Subtitle */}
        <div className="border-b border-[#B3B3B3]/60 pb-6 sm:pb-8">
          <h1
            aria-label={PROFILE.name}
            className="font-doto font-extrabold uppercase tracking-[0.03em] text-[#000000] leading-[0.92]"
            style={{ fontSize: "clamp(2.85rem, 11.5vw, 7.25rem)" }}
          >
            <MaskedReveal delay={0.04} duration={0.7}>
              <span className="block">SOHAN</span>
            </MaskedReveal>
            <MaskedReveal delay={0.12} duration={0.7}>
              <span className="block">TAMANG</span>
            </MaskedReveal>
          </h1>

          <MaskedReveal delay={0.22} duration={0.65} className="mt-3 sm:mt-4">
            <p className="font-garamond text-2xl font-normal text-[#000000]/85 sm:text-3xl lg:text-[2.25rem]">
              {PROFILE.subtitle}
            </p>
          </MaskedReveal>
        </div>

        {/* Integrated Editorial Portrait Frame */}
        <div className="my-6 grid flex-1 grid-cols-1 items-stretch gap-6 lg:my-8 lg:grid-cols-12 lg:gap-8">
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-end">
            <div className="border-t border-[#B3B3B3]/60 pt-4">
              <p className="font-doto text-xs tracking-[0.14em] uppercase text-[#000000]/65">
                IPGME&amp;R, KOLKATA
              </p>
              <p className="mt-1 font-garamond text-lg text-[#000000]/80">
                Medicine, software, and writing.
              </p>
            </div>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 flex items-stretch justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] aspect-[4/5] sm:max-w-[420px] lg:max-w-none lg:aspect-auto lg:min-h-[380px] xl:min-h-[430px] overflow-hidden rounded-2xl border border-[#000000] bg-[#F7F7F7]">
              <motion.div
                style={prefersReduced ? undefined : { y: portraitY }}
                className="relative h-full w-full scale-[1.06]"
              >
                <Image
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 420px"
                  className="object-cover object-top grayscale contrast-125"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Clean Bottom Poster Bar: Direct Links & Scroll Cue */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-[#B3B3B3]/60 pt-5"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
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
            className="group inline-flex items-center gap-2 font-doto text-xs font-semibold tracking-[0.14em] uppercase text-[#000000]/70 transition-colors duration-200 hover:text-[#000000]"
          >
            <span>Scroll</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E61E32"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
