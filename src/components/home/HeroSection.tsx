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

const DISPLAY_WORD_STYLE: React.CSSProperties = {
  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  fontWeight: 700,
  fontSize: "10.6cqw",
  lineHeight: 0.85,
  letterSpacing: "-0.025em",
  color: "#000000",
};

const CRIMSON_WORD_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-garamond), "EB Garamond", Georgia, serif',
  fontWeight: 500,
  fontStyle: "normal",
  fontSize: "4cqw",
  lineHeight: 1,
  color: "#E61E32",
  textShadow: "0 0 10px rgba(255,255,255,0.85)",
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Downward-only parallax (0px -> 18px) so bottom edge never lifts to reveal a cut line
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      ref={sectionRef}
      aria-label="Sohan Tamang, The Medical Techie"
      className="relative flex min-h-[calc(100svh-64px)] flex-col justify-center border-b border-[#B3B3B3]/60 bg-[#FFFFFF] px-0 pb-24 pt-2 md:min-h-[calc(100svh-72px)] md:items-center md:justify-between md:px-6 md:pb-6 md:pt-4"
    >
      {/* Unified Container-Query (cqw) Square Poster Artboard */}
      <div className="hero-poster relative aspect-[1/1.02] w-full overflow-hidden bg-[#FFFFFF] md:mx-auto md:aspect-square md:max-w-[min(780px,calc(100svh-145px))]">
        {/* Accessible semantic H1 for screen readers & SEO */}
        <h1 className="sr-only">
          {PROFILE.name}, {PROFILE.subtitle}
        </h1>

        {/* Layer 1: Edge-to-Edge B&W Portrait + Vertical Mask */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          style={prefersReduced ? undefined : { y: portraitY }}
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
        >
          <Image
            src="/images/hero/portrait-hero.webp"
            alt={PROFILE.name}
            width={1200}
            height={1229}
            priority
            sizes="(max-width: 768px) 100vw, 780px"
            className="hero-portrait-mask h-full w-full scale-[1.04] object-cover object-[50%_14%] mix-blend-multiply"
          />
        </motion.div>

        {/* Layer 2B: Multi-Layer White Airbrush Feather Veil */}
        <div
          aria-hidden="true"
          className="hero-feather-veil pointer-events-none absolute inset-0 z-[2]"
        />

        {/* Layer 2C: Micro Side-Edge Feather Over Lower 35% */}
        <div
          aria-hidden="true"
          className="hero-side-feather pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[35%]"
        />

        {/* Layer 2: Exact 3-Row Foreground Typography & Image Tiles (Pure cqw) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-[1cqw] px-[2.4cqw] pb-[1.8cqw] select-none"
        >
          {/* Row 1: HI + the (left) | medical + I AM (right) */}
          <motion.div
            initial={prefersReduced ? false : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.68, delay: 0.15, ease: EDITORIAL_EASE }}
            className="flex w-full items-baseline justify-between"
          >
            <div className="flex items-start">
              <span style={DISPLAY_WORD_STYLE}>HI</span>
              <span
                style={CRIMSON_WORD_STYLE}
                className="ml-[0.5cqw] mt-[0.5cqw]"
              >
                the
              </span>
            </div>

            <div className="flex items-baseline gap-[0.8cqw]">
              <span style={CRIMSON_WORD_STYLE}>medical</span>
              <span style={DISPLAY_WORD_STYLE}>I AM</span>
            </div>
          </motion.div>

          {/* Row 2: SOHAN (left) | Flower Rounded Dark Tile (right) */}
          <motion.div
            initial={prefersReduced ? false : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.68, delay: 0.23, ease: EDITORIAL_EASE }}
            className="flex w-full items-center justify-between"
          >
            <span style={DISPLAY_WORD_STYLE}>SOHAN</span>

            <div
              style={{
                width: "15.6cqw",
                height: "11.4cqw",
                borderRadius: "1.8cqw",
              }}
              className="shrink-0 overflow-hidden bg-[#000000]"
            >
              <Image
                src="/images/hero/flower.webp"
                alt=""
                width={736}
                height={727}
                priority
                className="h-full w-full object-cover transition-transform duration-250 ease-out hover:scale-[1.04]"
              />
            </div>
          </motion.div>

          {/* Row 3: Neuron Rounded Dark Tile (left) | techie + TAMANG (right) */}
          <motion.div
            initial={prefersReduced ? false : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.68, delay: 0.31, ease: EDITORIAL_EASE }}
            className="flex w-full items-end justify-between"
          >
            <div
              style={{
                width: "17.6cqw",
                height: "10.4cqw",
                borderRadius: "1.8cqw",
              }}
              className="shrink-0 overflow-hidden bg-[#000000]"
            >
              <Image
                src="/images/hero/neuron.webp"
                alt=""
                width={736}
                height={453}
                priority
                className="h-full w-full object-cover transition-transform duration-250 ease-out hover:scale-[1.04]"
              />
            </div>

            <div className="flex items-baseline gap-[0.8cqw]">
              <span style={CRIMSON_WORD_STYLE}>techie</span>
              <span style={DISPLAY_WORD_STYLE}>TAMANG</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Minimal Hero Bottom Link Strip */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.36, ease: EDITORIAL_EASE }}
        className="mx-auto mt-3 flex w-full max-w-[920px] flex-wrap items-center justify-between gap-4 border-t border-[#B3B3B3]/40 px-4 pt-3 md:px-0"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7">
          {PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.label === "Email" ? undefined : "_blank"}
              rel={social.label === "Email" ? undefined : "noopener noreferrer"}
              className="py-1 font-doto text-xs font-semibold tracking-[0.14em] uppercase text-[#555555] transition-colors duration-200 hover:text-[#000000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E61E32]"
            >
              {social.label}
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
    </section>
  );
}
