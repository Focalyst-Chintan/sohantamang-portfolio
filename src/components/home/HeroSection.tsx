"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "@/data/profile";
import {
  EDITORIAL_EASE,
  MaskedReveal,
} from "@/components/motion/MotionPrimitives";

const HERO_PILLS = [
  PROFILE.locationTag,
  PROFILE.institutionTag,
  PROFILE.roleTag,
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-[#B3B3B3]/60 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-16">
        {/* Micro-pills row */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-2 sm:gap-2.5"
        >
          {HERO_PILLS.map((pill, idx) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#B3B3B3] bg-[#FFFFFF] px-3 py-1 font-doto text-[10px] font-semibold tracking-[0.14em] uppercase text-[#000000]"
            >
              {idx === 0 && (
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                />
              )}
              {pill}
            </span>
          ))}
        </motion.div>

        {/* Asymmetric 12-Column Magazine-Cover Grid */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          {/* Left 7 Columns: Poster-Scale Typography & Subtitle */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1
                aria-label={PROFILE.name}
                className="font-doto font-extrabold uppercase tracking-[0.04em] text-[#000000] leading-[0.94]"
                style={{ fontSize: "clamp(2.75rem, 11vw, 6.5rem)" }}
              >
                <MaskedReveal delay={0.05} duration={0.7}>
                  <span className="block">SOHAN</span>
                </MaskedReveal>
                <MaskedReveal delay={0.14} duration={0.7}>
                  <span className="block">TAMANG</span>
                </MaskedReveal>
              </h1>

              <MaskedReveal delay={0.26} duration={0.65} className="mt-3 sm:mt-4">
                <p className="font-garamond text-2xl italic text-[#000000]/85 sm:text-3xl lg:text-4xl">
                  {PROFILE.subtitle}
                </p>
              </MaskedReveal>
            </div>

            {/* Mobile Portrait — large commanding B&W editorial frame */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-8 lg:hidden"
            >
              <div className="relative mx-auto w-full max-w-[340px] aspect-[4/5] overflow-hidden rounded-2xl border border-[#000000]/85 bg-[#F7F7F7]">
                <Image
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 340px, 480px"
                  className="object-cover object-top grayscale contrast-125"
                />
              </div>
            </motion.div>

            {/* Social Links & Scroll Indicator */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-8 border-t border-[#B3B3B3]/60 pt-6 lg:mt-16"
            >
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === "Email" ? undefined : "_blank"}
                    rel={
                      social.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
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

              <div className="mt-6 flex items-center justify-between gap-4">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 font-doto text-[11px] tracking-[0.14em] uppercase text-[#000000]/65 transition-colors duration-200 hover:text-[#000000]"
                >
                  <span>Scroll to explore</span>
                  <span aria-hidden="true" className="text-[#E61E32]">
                    ↓
                  </span>
                </a>
                <span className="font-doto text-[11px] tracking-[0.14em] text-[#000000]/45">
                  00 / INDEX
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right 5 Columns (Desktop): Authoritative B&W Portrait with Scroll Parallax */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.2, ease: EDITORIAL_EASE }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative min-h-[460px] xl:min-h-[520px] w-full overflow-hidden rounded-2xl border border-[#000000]/85 bg-[#F7F7F7]">
              <motion.div
                style={prefersReduced ? undefined : { y: portraitY }}
                className="relative h-full min-h-[460px] xl:min-h-[520px] w-full scale-[1.06]"
              >
                <Image
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 340px"
                  className="object-cover object-top grayscale contrast-125"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
