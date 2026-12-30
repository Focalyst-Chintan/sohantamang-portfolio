"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { PROFILE } from "@/data/profile";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

const DISPLAY_WORD_CLASS =
  "font-['Helvetica_Neue',Helvetica,Arial,sans-serif] text-[clamp(2.5rem,11.2vw,6.4rem)] leading-[0.86] tracking-[-0.03em] font-bold uppercase text-[#000000] select-none";

const CRIMSON_WORD_CLASS =
  "font-garamond not-italic font-normal text-[clamp(1.05rem,3.4vw,2.35rem)] leading-none lowercase text-[#E61E32] select-none";

const TILE_FRAME_CLASS =
  "rounded-[14px] sm:rounded-[20px] overflow-hidden bg-[#000000] shrink-0 h-[clamp(2.6rem,11vw,6.2rem)] w-[clamp(4.4rem,18vw,10.5rem)]";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={sectionRef}
      aria-label="Sohan Tamang, The Medical Techie"
      className="relative flex min-h-[84svh] md:min-h-[calc(100svh-72px)] flex-col justify-between border-b border-[#B3B3B3]/60 bg-[#FFFFFF]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 pb-5 pt-2 sm:px-8 sm:pb-7">
        {/* Centered Canva Poster Artboard Container */}
        <div className="relative mx-auto flex min-h-[430px] w-full max-w-[920px] flex-1 flex-col justify-end overflow-hidden pb-4 pt-6 sm:min-h-[540px] sm:pt-10 md:min-h-[600px]">
          {/* Accessible semantic H1 for screen readers & SEO */}
          <h1 className="sr-only">
            {PROFILE.name}, {PROFILE.subtitle}
          </h1>

          {/* Layer 1: Centered Seamless B&W Portrait (Background / Midground Anchor) */}
          <motion.div
            aria-hidden="true"
            initial={
              prefersReduced ? false : { opacity: 0, scale: 1.03 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            style={prefersReduced ? undefined : { y: portraitY }}
            className="pointer-events-none absolute inset-x-0 bottom-0 top-2 flex justify-center select-none sm:top-4"
          >
            <div className="relative flex h-full w-[86%] max-w-[580px] justify-center sm:w-[70%] md:w-[62%]">
              <Image
                src={PROFILE.portrait}
                alt={PROFILE.name}
                width={900}
                height={1125}
                priority
                sizes="(max-width: 640px) 86vw, (max-width: 768px) 70vw, 580px"
                className="h-full w-full object-contain object-top grayscale contrast-110 mix-blend-multiply"
              />
              {/* Gentle bottom white fade only over the lower shoulders */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-t from-white via-white/55 to-transparent" />
            </div>
          </motion.div>

          {/* Layer 2: Exact 3-Row Foreground Editorial Typography Grid */}
          <div
            aria-hidden="true"
            className="relative z-10 flex w-full flex-col gap-1.5 sm:gap-2.5"
          >
            {/* Row 1: HI + the (left) | medical + I AM (right) */}
            <motion.div
              initial={prefersReduced ? false : { y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.05, ease: EDITORIAL_EASE }}
              className="flex w-full items-baseline justify-between gap-2"
            >
              <div className="flex items-start gap-1 sm:gap-2">
                <span className={DISPLAY_WORD_CLASS}>HI</span>
                <span className={`${CRIMSON_WORD_CLASS} mt-[0.12em]`}>the</span>
              </div>

              <div className="flex items-baseline gap-1.5 sm:gap-2.5">
                <span className={CRIMSON_WORD_CLASS}>medical</span>
                <span className={`${DISPLAY_WORD_CLASS} text-right`}>I AM</span>
              </div>
            </motion.div>

            {/* Row 2: SOHAN (left) | Flower Tile (right) */}
            <motion.div
              initial={prefersReduced ? false : { y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.14, ease: EDITORIAL_EASE }}
              className="flex w-full items-center justify-between gap-2"
            >
              <span className={DISPLAY_WORD_CLASS}>SOHAN</span>

              <motion.div
                initial={prefersReduced ? false : { scale: 0.92 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.72, delay: 0.14, ease: EDITORIAL_EASE }}
                className={TILE_FRAME_CLASS}
              >
                <Image
                  src="/images/hero/flower.webp"
                  alt=""
                  width={736}
                  height={727}
                  priority
                  className="h-full w-full object-cover transition-transform duration-250 ease-out hover:scale-[1.04]"
                />
              </motion.div>
            </motion.div>

            {/* Row 3: Neuron Tile (left) | techie + TAMANG (right) */}
            <motion.div
              initial={prefersReduced ? false : { y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.23, ease: EDITORIAL_EASE }}
              className="flex w-full items-center justify-between gap-2"
            >
              <motion.div
                initial={prefersReduced ? false : { scale: 0.92 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.72, delay: 0.23, ease: EDITORIAL_EASE }}
                className={TILE_FRAME_CLASS}
              >
                <Image
                  src="/images/hero/neuron.webp"
                  alt=""
                  width={736}
                  height={453}
                  priority
                  className="h-full w-full object-cover transition-transform duration-250 ease-out hover:scale-[1.04]"
                />
              </motion.div>

              <div className="flex items-baseline gap-1.5 sm:gap-2.5">
                <span className={CRIMSON_WORD_CLASS}>techie</span>
                <span className={`${DISPLAY_WORD_CLASS} text-right`}>
                  TAMANG
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Layer 3: Minimal Hero Footer Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EDITORIAL_EASE }}
          className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#B3B3B3]/40 pt-4"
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
