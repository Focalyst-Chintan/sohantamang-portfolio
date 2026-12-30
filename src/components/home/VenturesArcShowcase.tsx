"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { Venture } from "@/data/ventures";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

// Single shared circle coordinate system (SVG + HTML use exact same pixels)
const WHEEL_WIDTH = 320;
const WHEEL_HEIGHT = 440;
const CIRCLE_R = 360;
const CIRCLE_CX = -280; // Rightmost point of circle sits at x = -280 + 360 = 80px
const CIRCLE_CY = WHEEL_HEIGHT / 2; // 220px
const ANGLE_STEP_DEG = 26;

interface PolarWheelItemProps {
  venture: Venture;
  itemIndex: number;
  smoothIndex: MotionValue<number>;
  isActive: boolean;
  onSelect: (index: number) => void;
}

function PolarWheelItem({
  venture,
  itemIndex,
  smoothIndex,
  isActive,
  onSelect,
}: PolarWheelItemProps) {
  const delta = useTransform(smoothIndex, (s) => itemIndex - s);
  const angleDeg = useTransform(delta, (d) => d * ANGLE_STEP_DEG);
  const angleRad = useTransform(angleDeg, (deg) => (deg * Math.PI) / 180);

  // Exact perimeter point (x, y) on the shared circle
  const x = useTransform(angleRad, (rad) => CIRCLE_CX + CIRCLE_R * Math.cos(rad));
  const y = useTransform(angleRad, (rad) => CIRCLE_CY + CIRCLE_R * Math.sin(rad));

  // Label tilt, scale, and opacity along the curve
  const labelRotate = useTransform(angleDeg, (deg) => deg * 0.45);
  const labelScale = useTransform(delta, [-1.4, 0, 1.4], [0.85, 1, 0.85]);
  const labelOpacity = useTransform(
    delta,
    [-2, -1, 0, 1, 2],
    [0.18, 0.38, 1, 0.38, 0.18]
  );

  // Single dot on the arc: scales 6px (#B3B3B3) -> 10px (#E61E32) at 0 deg
  const dotSize = useTransform(delta, [-0.6, 0, 0.6], [6, 10, 6]);
  const dotColor = useTransform(
    delta,
    [-0.38, 0, 0.38],
    ["#B3B3B3", "#E61E32", "#B3B3B3"]
  );

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(itemIndex)}
      style={{ x, y }}
      aria-current={isActive ? "true" : undefined}
      className="absolute left-0 top-0 h-0 w-0 overflow-visible focus-visible:outline-none cursor-pointer group"
    >
      {/* Single perimeter dot centered dead-on (x, y) */}
      <motion.span
        aria-hidden="true"
        style={{
          width: dotSize,
          height: dotSize,
          backgroundColor: dotColor,
        }}
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      {/* Venture label neatly to the right of its dot (x + 22px, y) */}
      <motion.span
        style={{
          rotate: labelRotate,
          scale: labelScale,
          opacity: labelOpacity,
        }}
        className={`absolute left-[22px] top-0 -translate-y-1/2 origin-left whitespace-nowrap font-doto text-xl tracking-[0.06em] uppercase transition-colors duration-200 ${
          isActive
            ? "font-bold text-[#000000]"
            : "font-medium text-[#737373] group-hover:text-[#000000]"
        }`}
      >
        {venture.name}
      </motion.span>
    </motion.button>
  );
}

export function VenturesArcShowcase({ ventures }: { ventures: Venture[] }) {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();

  const items = ventures.slice(0, 4);
  const total = items.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const rawIndex = useTransform(scrollYProgress, [0, 1], [0, Math.max(0, total - 1)]);
  const smoothIndex = useSpring(rawIndex, {
    stiffness: 140,
    damping: 24,
    mass: 0.5,
  });

  const smoothTrackProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.5,
  });
  const travelingDotLeft = useTransform(
    smoothTrackProgress,
    [0, 1],
    ["0%", "100%"]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      total - 1,
      Math.max(0, Math.round(latest * (total - 1)))
    );
    if (next !== activeIdx) {
      setActiveIdx(next);
    }
  });

  const handleSelectStop = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) {
      setActiveIdx(index);
      return;
    }
    const targetY =
      containerTop + (index / Math.max(1, total - 1)) * scrollableDistance;
    window.scrollTo({
      top: targetY,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const activeVenture = items[activeIdx] ?? items[0];
  if (!activeVenture) return null;

  return (
    <section
      ref={containerRef}
      aria-label="Selected Ventures"
      className="relative h-[280vh] lg:h-[320vh] border-b border-[#B3B3B3]/60 bg-[#F7F7F7]"
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8">
          {/* Section Header */}
          <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-4 lg:mb-8">
            <h2 className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl">
              SELECTED VENTURES
            </h2>
            <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/55">
              {activeIdx + 1} / {total}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* ================= MOBILE (< lg) STRAIGHT-LINE SCROLL TRACK ================= */}
            <div className="lg:hidden">
              {/* Animated Venture Name + Crimson Index Counter */}
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <div className="min-h-[32px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeVenture.id}
                      initial={prefersReduced ? false : { y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: -10, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="font-doto text-2xl font-extrabold tracking-[0.04em] uppercase text-[#000000]"
                    >
                      {activeVenture.name}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <span className="shrink-0 font-doto text-xs font-bold tracking-[0.14em] uppercase text-[#E61E32]">
                  0{activeIdx + 1} / 0{total}
                </span>
              </div>

              {/* Straight Horizontal 1px Steel Grey Line + Traveling Crimson Progress & Dot */}
              <div className="relative flex h-9 items-center">
                {/* Base 1px Steel Grey Line */}
                <div className="relative h-px w-full bg-[#B3B3B3]/60">
                  {/* Continuous Crimson Progress Fill */}
                  <motion.div
                    style={{
                      scaleX: prefersReduced
                        ? activeIdx / Math.max(1, total - 1)
                        : smoothTrackProgress,
                    }}
                    className="absolute inset-y-0 left-0 w-full origin-left bg-[#E61E32]"
                  />

                  {/* 4 Evenly Spaced Tappable Tick Marks */}
                  {items.map((venture, idx) => {
                    const pct = `${(idx / Math.max(1, total - 1)) * 100}%`;
                    return (
                      <button
                        key={venture.id}
                        type="button"
                        onClick={() => handleSelectStop(idx)}
                        aria-label={`Jump to ${venture.name}`}
                        style={{ left: pct }}
                        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-2.5 w-px transition-colors duration-200 ${
                            idx <= activeIdx ? "bg-[#E61E32]" : "bg-[#B3B3B3]"
                          }`}
                        />
                      </button>
                    );
                  })}

                  {/* Traveling 10px Crimson Red Dot */}
                  <motion.span
                    aria-hidden="true"
                    style={{
                      left: prefersReduced
                        ? `${(activeIdx / Math.max(1, total - 1)) * 100}%`
                        : travelingDotLeft,
                    }}
                    className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E61E32]"
                  />
                </div>
              </div>
            </div>

            {/* ================= DESKTOP (lg+) EXACT POLAR-MATH CURVED WHEEL ================= */}
            <div className="hidden lg:col-span-4 lg:flex lg:items-center">
              <div
                className="relative overflow-hidden select-none"
                style={{ width: WHEEL_WIDTH, height: WHEEL_HEIGHT }}
              >
                {/* Shared 1px Steel Grey Circle Arc */}
                <svg
                  width={WHEEL_WIDTH}
                  height={WHEEL_HEIGHT}
                  viewBox={`0 0 ${WHEEL_WIDTH} ${WHEEL_HEIGHT}`}
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                >
                  <circle
                    cx={CIRCLE_CX}
                    cy={CIRCLE_CY}
                    r={CIRCLE_R}
                    fill="none"
                    stroke="#B3B3B3"
                    strokeWidth="1"
                  />
                </svg>

                {/* 4 Venture Stops Riding Exact Polar Coordinates on the Arc */}
                {items.map((venture, idx) => (
                  <PolarWheelItem
                    key={venture.id}
                    venture={venture}
                    itemIndex={idx}
                    smoothIndex={smoothIndex}
                    isActive={idx === activeIdx}
                    onSelect={handleSelectStop}
                  />
                ))}
              </div>
            </div>

            {/* ================= RIGHT ACTIVE VENTURE CARD ================= */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeVenture.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="rounded-2xl border border-[#B3B3B3] bg-[#FFFFFF] p-6 sm:p-8"
                >
                  {/* Clean Horizontal Editorial Logo Header (Large, Trimmed Wordmark) */}
                  <div className="border-b border-[#B3B3B3]/50 pb-5">
                    <h3 className="sr-only">{activeVenture.name}</h3>
                    {activeVenture.logo && (
                      <div className="flex items-center">
                        <Image
                          src={activeVenture.logo}
                          alt={activeVenture.name}
                          width={480}
                          height={160}
                          className="h-14 sm:h-16 md:h-20 w-auto max-w-[240px] object-contain object-left grayscale contrast-125 mix-blend-multiply"
                        />
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-garamond text-lg font-medium text-[#000000]/80">
                        {activeVenture.role}
                      </p>
                      {activeVenture.period && (
                        <p className="font-doto text-[11px] tracking-[0.08em] uppercase text-[#000000]/55">
                          {activeVenture.period}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-5 font-garamond text-[18px] leading-[1.65] text-[#000000]/85 sm:text-[19px]">
                    {activeVenture.description}
                  </p>

                  {activeVenture.stack && activeVenture.stack.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeVenture.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#B3B3B3] bg-[#F7F7F7] px-3 py-1 font-doto text-[10px] font-semibold tracking-[0.08em] uppercase text-[#000000]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#B3B3B3]/45 pt-5">
                    {activeVenture.primaryUrl && (
                      <KnowMoreButton
                        href={activeVenture.primaryUrl}
                        external
                        label="Know More"
                        ariaLabel={`Know more about ${activeVenture.name}`}
                      />
                    )}

                    {activeVenture.directLinks &&
                      activeVenture.directLinks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                          {activeVenture.directLinks.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-doto text-[11px] font-semibold tracking-[0.1em] uppercase text-[#000000]/75 underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:text-[#000000] hover:decoration-[#E61E32]"
                            >
                              {link.label} ↗
                            </a>
                          ))}
                        </div>
                      )}
                  </div>
                </motion.article>
              </AnimatePresence>

              <div className="mt-5">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:decoration-[#E61E32]"
                >
                  Explore all work &amp; hackathons →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
