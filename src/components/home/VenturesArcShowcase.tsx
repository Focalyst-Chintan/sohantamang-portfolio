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

interface WheelStopProps {
  venture: Venture;
  index: number;
  smoothProgress: MotionValue<number>;
  total: number;
  isActive: boolean;
  onSelect: (index: number) => void;
}

function WheelStopItem({
  venture,
  index,
  smoothProgress,
  total,
  isActive,
  onSelect,
}: WheelStopProps) {
  // Map continuous scroll progress [0..1] to item index [0..total-1]
  const activeFloat = useTransform(smoothProgress, [0, 1], [0, total - 1]);
  const delta = useTransform(activeFloat, (val) => index - val);

  // Position along a vertical left-edge circular arc (center at y=0, x=44)
  const angleRad = useTransform(delta, (d) => d * 0.48);
  const x = useTransform(angleRad, (a) => Math.cos(a) * 44 - 16);
  const y = useTransform(angleRad, (a) => Math.sin(a) * 145);
  const opacity = useTransform(delta, [-2, -1, 0, 1, 2], [0.22, 0.48, 1, 0.48, 0.22]);
  const scale = useTransform(delta, [-1.5, 0, 1.5], [0.9, 1, 0.9]);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      style={{ x, y, opacity, scale }}
      className="absolute left-0 top-1/2 -translate-y-1/2 flex min-h-[44px] items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E61E32] cursor-pointer"
    >
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full border transition-colors duration-200 ${
          isActive
            ? "border-[#E61E32] bg-[#E61E32]"
            : "border-[#000000] bg-[#FFFFFF]"
        }`}
      />
      <span
        className={`font-doto text-sm sm:text-base tracking-[0.06em] uppercase whitespace-nowrap transition-colors duration-200 ${
          isActive ? "font-extrabold text-[#000000]" : "font-medium text-[#000000]/75"
        }`}
      >
        {venture.name}
      </span>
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

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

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
        <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8">
          {/* Clean Section Header (No Numbers) */}
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-4 lg:mb-10">
            <h2 className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl">
              SELECTED VENTURES
            </h2>
            <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/55">
              {activeIdx + 1} / {total}
            </span>
          </div>

          {/* Mobile Quick Switcher Pills + Desktop Curved Wheel */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Mobile Compact Horizontal Wheel Pills */}
            <div className="flex flex-wrap gap-2 lg:hidden">
              {items.map((venture, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={venture.id}
                    type="button"
                    onClick={() => handleSelectStop(idx)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 font-doto text-xs font-bold tracking-[0.06em] uppercase transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "border-[#000000] bg-[#000000] text-[#FFFFFF]"
                        : "border-[#B3B3B3] bg-[#FFFFFF] text-[#000000]"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                      />
                    )}
                    <span>{venture.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Left Vertical Curved Wheel */}
            <div className="hidden lg:col-span-4 lg:flex lg:items-center">
              <div className="relative h-[320px] w-full max-w-[300px]">
                {/* Vertical Left-Edge Circular Arc SVG */}
                <svg
                  viewBox="0 0 120 320"
                  className="pointer-events-none absolute inset-y-0 left-0 h-full w-[120px] overflow-visible"
                  aria-hidden="true"
                >
                  <path
                    d="M 8 16 Q 68 160 8 304"
                    fill="none"
                    stroke="#B3B3B3"
                    strokeWidth="1.25"
                  />
                  {/* Static center focus ring */}
                  <circle
                    cx="38"
                    cy="160"
                    r="9"
                    fill="none"
                    stroke="#E61E32"
                    strokeWidth="1.25"
                    strokeOpacity="0.45"
                  />
                </svg>

                {/* Rotating Venture Names Along the Curve */}
                <div className="relative h-full w-full pl-3">
                  {items.map((venture, idx) => (
                    <WheelStopItem
                      key={venture.id}
                      venture={venture}
                      index={idx}
                      smoothProgress={smoothProgress}
                      total={total}
                      isActive={idx === activeIdx}
                      onSelect={handleSelectStop}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Active Venture Showcase Card (Direct External Links, Zero Modal) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeVenture.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="rounded-2xl border border-[#B3B3B3] bg-[#FFFFFF] p-5 sm:p-8"
                >
                  <div className="flex flex-col gap-5 border-b border-[#B3B3B3]/50 pb-5 sm:flex-row sm:items-center">
                    <div className="flex items-center justify-center rounded-xl border border-[#B3B3B3]/60 bg-[#F7F7F7] px-6 py-4 sm:px-7 sm:py-5">
                      {activeVenture.logo && (
                        <Image
                          src={activeVenture.logo}
                          alt={`${activeVenture.name} logo`}
                          width={200}
                          height={200}
                          className="h-16 w-auto sm:h-20 object-contain grayscale contrast-125"
                        />
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-doto text-2xl font-extrabold tracking-[0.06em] uppercase text-[#000000] sm:text-3xl">
                        {activeVenture.name}
                      </h3>
                      <p className="mt-1 font-garamond text-lg text-[#000000]/75">
                        {activeVenture.role}
                      </p>
                      {activeVenture.period && (
                        <p className="mt-1 font-doto text-[11px] tracking-[0.08em] uppercase text-[#000000]/50">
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

              <div className="mt-6">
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
