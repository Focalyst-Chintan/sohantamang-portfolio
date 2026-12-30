"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Venture } from "@/data/ventures";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

// Coordinates along a smooth quadratic arc in a 400x92 SVG viewBox
const ARC_STOPS = [
  { cx: 52, cy: 66 },
  { cx: 150, cy: 30 },
  { cx: 250, cy: 30 },
  { cx: 348, cy: 66 },
] as const;

export function VenturesArcShowcase({ ventures }: { ventures: Venture[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [drawerVenture, setDrawerVenture] = useState<Venture | null>(null);
  const prefersReduced = useReducedMotion();

  const activeVenture = ventures[activeIdx] ?? ventures[0];

  useEffect(() => {
    if (!drawerVenture) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerVenture(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerVenture]);

  if (!activeVenture) return null;

  const activeStop = ARC_STOPS[activeIdx] ?? ARC_STOPS[0];

  return (
    <section className="border-b border-[#B3B3B3]/60 bg-[#F7F7F7]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
          <div className="flex items-baseline gap-3">
            <span className="font-doto text-xs font-bold tracking-[0.14em] text-[#E61E32]">
              02
            </span>
            <h2 className="font-doto text-lg font-bold tracking-[0.1em] uppercase sm:text-2xl">
              Selected Ventures
            </h2>
          </div>
          <span className="font-doto text-[11px] tracking-[0.14em] uppercase text-[#000000]/60">
            0{activeIdx + 1} / 0{ventures.length} · Tap to switch
          </span>
        </div>

        {/* Interactive Arc Selector + 2-Column Showcase */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Curved Arc Dial & Stop Controls */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Tactile Curved SVG Arc */}
            <div className="relative mx-auto w-full max-w-[400px] select-none">
              <svg
                viewBox="0 0 400 92"
                className="w-full h-auto overflow-visible"
                aria-hidden="true"
              >
                {/* Base 1px Steel Grey Curved Arc */}
                <path
                  d="M 24 80 Q 200 -4 376 80"
                  fill="none"
                  stroke="#B3B3B3"
                  strokeWidth="1.25"
                />

                {/* Subtle tick marks + stops */}
                {ventures.slice(0, 4).map((venture, idx) => {
                  const pt = ARC_STOPS[idx];
                  const isActive = idx === activeIdx;
                  return (
                    <g
                      key={venture.id}
                      onClick={() => setActiveIdx(idx)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.cx}
                        cy={pt.cy}
                        r={isActive ? 16 : 12}
                        fill="transparent"
                      />
                      <circle
                        cx={pt.cx}
                        cy={pt.cy}
                        r={isActive ? 6 : 4}
                        fill={isActive ? "#E61E32" : "#FFFFFF"}
                        stroke={isActive ? "#E61E32" : "#000000"}
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}

                {/* Smooth gliding outer crimson ring on active stop */}
                <motion.circle
                  animate={{ cx: activeStop.cx, cy: activeStop.cy }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.35, ease: EDITORIAL_EASE }
                  }
                  r="11"
                  fill="none"
                  stroke="#E61E32"
                  strokeWidth="1.25"
                  strokeOpacity="0.6"
                />
              </svg>
            </div>

            {/* Numbered Stop Buttons (Accessible, >=44px tap targets) */}
            <div
              role="tablist"
              aria-label="Selected ventures selector"
              className="mt-2 grid grid-cols-2 gap-2.5 sm:gap-3"
            >
              {ventures.slice(0, 4).map((venture, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={venture.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`group relative flex min-h-[52px] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer ${
                      isActive
                        ? "border-[#000000] bg-[#000000] text-[#FFFFFF]"
                        : "border-[#B3B3B3] bg-[#FFFFFF] text-[#000000] hover:border-[#000000]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`block font-doto text-[10px] font-bold tracking-[0.14em] ${
                          isActive ? "text-[#E61E32]" : "text-[#000000]/45"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="mt-0.5 block truncate font-doto text-xs font-bold tracking-[0.06em] uppercase">
                        {venture.name}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-200 ${
                        isActive
                          ? "bg-[#E61E32]"
                          : "bg-[#B3B3B3]/60 group-hover:bg-[#000000]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Venture Showcase Stage with Large Logo Presentation */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVenture.id}
                role="tabpanel"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                onClick={() => setDrawerVenture(activeVenture)}
                className="group cursor-pointer rounded-2xl border border-[#B3B3B3] bg-[#FFFFFF] p-6 transition-colors duration-200 hover:border-[#000000] sm:p-8"
              >
                {/* Prominent Large Logo Stage */}
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-b border-[#B3B3B3]/50 pb-6">
                  <div className="flex items-center justify-center rounded-xl border border-[#B3B3B3]/60 bg-[#F7F7F7] px-6 py-5 sm:px-8 sm:py-6">
                    {activeVenture.logo && (
                      <Image
                        src={activeVenture.logo}
                        alt={`${activeVenture.name} logo`}
                        width={220}
                        height={220}
                        className="h-20 w-auto sm:h-24 object-contain grayscale contrast-125 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  <div className="flex-1 sm:pl-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#E61E32]">
                        0{activeIdx + 1} / VENTURE
                      </span>
                      {activeVenture.period && (
                        <span className="font-doto text-[10px] tracking-[0.1em] uppercase text-[#000000]/55">
                          {activeVenture.period.split("—")[0].trim()}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-doto text-2xl font-extrabold tracking-[0.06em] uppercase text-[#000000] sm:text-3xl">
                      {activeVenture.name}
                    </h3>
                    <p className="mt-1 font-garamond text-lg italic text-[#000000]/75">
                      {activeVenture.role}
                    </p>
                  </div>
                </div>

                {/* Concise Description */}
                <p className="mt-6 font-garamond text-[18px] leading-[1.68] text-[#000000]/85">
                  {activeVenture.description}
                </p>

                {/* Key Stack / Domain Tags */}
                {activeVenture.stack && activeVenture.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeVenture.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#B3B3B3] bg-[#F7F7F7] px-3 py-1 font-doto text-[10px] font-semibold tracking-[0.1em] uppercase text-[#000000]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* CTA Row */}
                <div
                  className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#B3B3B3]/45 pt-5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <KnowMoreButton
                    onClick={() => setDrawerVenture(activeVenture)}
                    label="Know More"
                    ariaLabel={`Know more about ${activeVenture.name}`}
                  />
                  <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/50">
                    Open details ↗
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Explore All Work Link */}
        <div className="mt-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:decoration-[#E61E32]"
          >
            Explore all work &amp; hackathons →
          </Link>
        </div>
      </div>

      {/* Crisp Monochrome Venture Detail Drawer (Spring-free 200ms) */}
      <AnimatePresence>
        {drawerVenture && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="venture-drawer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#000000]/55 p-0 sm:items-center sm:p-6"
            onClick={() => setDrawerVenture(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReduced ? undefined : { y: 16, opacity: 0 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-[#B3B3B3] bg-[#FFFFFF] p-6 shadow-xl sm:rounded-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
                <div className="flex items-center gap-4">
                  {drawerVenture.logo && (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#B3B3B3]/70 bg-[#F7F7F7] p-2">
                      <Image
                        src={drawerVenture.logo}
                        alt={`${drawerVenture.name} logo`}
                        width={96}
                        height={96}
                        className="h-12 w-auto object-contain grayscale contrast-125"
                      />
                    </div>
                  )}
                  <div>
                    <h3
                      id="venture-drawer-title"
                      className="font-doto text-xl font-extrabold tracking-[0.08em] uppercase text-[#000000]"
                    >
                      {drawerVenture.name}
                    </h3>
                    <p className="mt-0.5 font-garamond text-base italic text-[#000000]/75">
                      {drawerVenture.role}
                    </p>
                    {drawerVenture.period && (
                      <p className="mt-0.5 font-doto text-[10px] tracking-[0.1em] uppercase text-[#000000]/55">
                        {drawerVenture.period}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerVenture(null)}
                  aria-label="Close venture details"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B3B3B3] font-doto text-sm text-[#000000] transition-colors duration-200 hover:border-[#000000] hover:bg-[#F7F7F7] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <p className="mt-5 font-garamond text-[18px] leading-[1.68] text-[#000000]/90">
                {drawerVenture.description}
              </p>

              {drawerVenture.stack && drawerVenture.stack.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {drawerVenture.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#B3B3B3] bg-[#F7F7F7] px-3 py-1 font-doto text-[10px] font-semibold tracking-[0.08em] uppercase text-[#000000]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}

              {drawerVenture.socials && drawerVenture.socials.length > 0 && (
                <div className="mt-5 border-t border-[#B3B3B3]/50 pt-4">
                  <p className="font-doto text-[10px] tracking-[0.14em] uppercase text-[#000000]/55">
                    Official Channels
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                    {drawerVenture.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#B3B3B3] underline-offset-4 hover:decoration-[#E61E32]"
                      >
                        {s.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {drawerVenture.primaryUrl && (
                  <KnowMoreButton
                    href={drawerVenture.primaryUrl}
                    external
                    label="Know More"
                    ariaLabel={`Know more about ${drawerVenture.name}`}
                  />
                )}
                {drawerVenture.secondaryLink && (
                  <a
                    href={drawerVenture.secondaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#000000] px-5 py-2.5 font-doto text-xs tracking-wider uppercase text-[#000000] transition-colors duration-200 hover:bg-[#F7F7F7]"
                  >
                    {drawerVenture.secondaryLink.label} ↗
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
