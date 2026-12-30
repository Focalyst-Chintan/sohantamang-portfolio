"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import type { GroundworkEntry, GroundworkPhoto } from "@/data/groundwork";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";
import {
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  MaskedReveal,
} from "@/components/motion/MotionPrimitives";

interface GroundworkTimelineProps {
  entries: GroundworkEntry[];
}

export function GroundworkTimeline({ entries }: GroundworkTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const [selectedEntry, setSelectedEntry] = useState<GroundworkEntry | null>(
    null
  );
  const [expandedPhoto, setExpandedPhoto] = useState<GroundworkPhoto | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 80%"],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const openDrawer = (entry: GroundworkEntry) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setExpandedPhoto(null);
    setSelectedEntry(entry);
  };

  const closeDrawer = () => {
    setExpandedPhoto(null);
    setSelectedEntry(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedEntry) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (expandedPhoto) {
          setExpandedPhoto(null);
        } else {
          setSelectedEntry(null);
          requestAnimationFrame(() => {
            lastTriggerRef.current?.focus();
          });
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedEntry, expandedPhoto]);

  return (
    <>
      {/* Header Band (#FFFFFF Canvas) */}
      <section className="border-b border-[#B3B3B3]/60 bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <MaskedReveal>
            <div className="flex flex-wrap items-baseline gap-4">
              <h1 className="font-doto text-4xl font-extrabold leading-[1.04] tracking-[0.04em] uppercase text-[#000000] sm:text-6xl">
                GROUNDWORK
              </h1>
              <span
                aria-hidden="true"
                className="font-doto text-2xl font-extrabold tracking-[0.14em] text-[#E61E32] sm:text-4xl"
              >
                {"///"}
              </span>
            </div>
          </MaskedReveal>

          <MaskedReveal delay={0.1}>
            <p className="mt-5 max-w-2xl font-garamond text-xl leading-[1.55] text-[#000000]/75 sm:text-2xl">
              A running record of blood donations, community health camps, and
              fieldwork outside the classroom.
            </p>
          </MaskedReveal>
        </div>
      </section>

      {/* Scroll-Linked Vertical Timeline (#FFFFFF Canvas) */}
      <section
        aria-labelledby="fieldwork-timeline-heading"
        className="bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-12 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
            <h2
              id="fieldwork-timeline-heading"
              className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl"
            >
              FIELDWORK LOG
            </h2>
            <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#000000]/55">
              {entries.length} RECORDS
            </span>
          </div>

          <div ref={timelineRef} className="relative pl-8 sm:pl-12">
            {/* Continuous 1px Steel Grey Left Track */}
            <div
              aria-hidden="true"
              className="absolute bottom-3 left-[11px] top-3 w-px bg-[#B3B3B3]/75 sm:left-[15px]"
            />

            {/* Scroll-Driven Crimson Red Progress Line */}
            <motion.div
              aria-hidden="true"
              style={{
                scaleY: prefersReduced ? 1 : smoothScaleY,
              }}
              className="absolute bottom-3 left-[10.5px] top-3 w-[2px] origin-top bg-[#E61E32] sm:left-[14.5px]"
            />

            <ol className="space-y-8 sm:space-y-10">
              {entries.map((entry, idx) => {
                const isUpcoming = entry.status === "UPCOMING";
                return (
                  <motion.li
                    key={entry.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={EDITORIAL_VIEWPORT}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(idx * 0.06, 0.24),
                      ease: EDITORIAL_EASE,
                    }}
                    className="relative"
                  >
                    {/* Date Node Marker on the Track */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border bg-[#FFFFFF] sm:-left-12 sm:h-8 sm:w-8 ${
                        isUpcoming ? "border-[#E61E32]" : "border-[#000000]"
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          isUpcoming ? "bg-[#E61E32]" : "bg-[#000000]"
                        }`}
                      />
                    </span>

                    {/* Timeline Card */}
                    <article className="rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 transition-colors duration-200 hover:border-[#000000] sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-doto text-xs font-extrabold tracking-[0.14em] uppercase text-[#000000]">
                            {entry.date}
                          </span>
                          <span aria-hidden="true" className="text-[#B3B3B3]">
                            ·
                          </span>
                          <span className="font-doto text-[11px] tracking-[0.1em] uppercase text-[#000000]/65">
                            {entry.location}
                          </span>
                        </div>

                        {isUpcoming && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E61E32] bg-[#FFFFFF] px-3 py-1 font-doto text-[10px] font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                            <span
                              aria-hidden="true"
                              className="inline-block h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                            />
                            UPCOMING
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-garamond text-2xl font-semibold text-[#000000] sm:text-3xl">
                        {entry.title}
                      </h3>

                      <p className="mt-2.5 max-w-2xl font-garamond text-[18px] leading-[1.65] text-[#000000]/80">
                        {entry.summary}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#B3B3B3]/45 pt-5">
                        <KnowMoreButton
                          onClick={() => openDrawer(entry)}
                          label="Know More"
                          ariaLabel={`Read field record for ${entry.title}`}
                        />
                        <span className="font-doto text-[10px] tracking-[0.12em] uppercase text-[#000000]/55">
                          {entry.photos.length > 0
                            ? `${entry.photos.length} ${
                                entry.photos.length === 1 ? "PHOTO" : "PHOTOS"
                              } · FIELD REPORT`
                            : "FIELD REPORT"}
                        </span>
                      </div>
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Editorial Article Reader Drawer (Spring-Free 200ms Transition) */}
      <AnimatePresence>
        {selectedEntry && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
            role="dialog"
            aria-modal="true"
            aria-labelledby="field-drawer-title"
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close field report"
              onClick={closeDrawer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed inset-0 bg-[#000000]/65 cursor-pointer"
            />

            {/* Scrollable Article Slide-Over / Bottom-Sheet */}
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { x: 40, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative z-10 flex max-h-[90svh] w-full flex-col overflow-hidden rounded-t-2xl border-t border-[#B3B3B3] bg-[#FFFFFF] text-[#000000] sm:h-full sm:max-h-none sm:max-w-2xl sm:rounded-none sm:rounded-l-2xl sm:border-l sm:border-t-0"
            >
              {/* Sticky Reader Top Bar */}
              <div className="flex items-start justify-between gap-4 border-b border-[#B3B3B3]/60 bg-[#F7F7F7] px-6 py-5 sm:px-9 sm:py-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-doto text-xs font-extrabold tracking-[0.14em] uppercase text-[#E61E32]">
                      {selectedEntry.date}
                    </span>
                    <span aria-hidden="true" className="text-[#B3B3B3]">
                      ·
                    </span>
                    <span className="font-doto text-[11px] tracking-[0.1em] uppercase text-[#000000]/65">
                      {selectedEntry.location}
                    </span>
                    {selectedEntry.status === "UPCOMING" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E61E32] bg-[#FFFFFF] px-2.5 py-0.5 font-doto text-[10px] font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                        <span
                          aria-hidden="true"
                          className="inline-block h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                        />
                        UPCOMING
                      </span>
                    )}
                  </div>
                  <h3
                    id="field-drawer-title"
                    className="mt-2.5 font-garamond text-2xl font-semibold leading-snug text-[#000000] sm:text-3xl"
                  >
                    {selectedEntry.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close drawer"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#B3B3B3] bg-[#FFFFFF] px-3.5 font-doto text-xs font-bold uppercase text-[#000000] transition-colors duration-200 hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable Editorial Article Body */}
              <article className="flex-1 overflow-y-auto px-6 py-7 sm:px-9 sm:py-9">
                <div className="space-y-7">
                  {selectedEntry.paragraphs.map((paragraph, pIdx) => {
                    const photoAfter = selectedEntry.photos[pIdx];
                    return (
                      <div key={pIdx} className="space-y-7">
                        <p className="font-garamond text-[19px] leading-[1.74] text-[#000000]/90 sm:text-[20px]">
                          {paragraph}
                        </p>

                        {photoAfter && (
                          <figure className="overflow-hidden rounded-xl border border-[#B3B3B3] bg-[#F7F7F7]">
                            <button
                              type="button"
                              onClick={() => setExpandedPhoto(photoAfter)}
                              aria-label={`Expand photo: ${photoAfter.caption}`}
                              className="group block w-full overflow-hidden bg-[#000000]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer"
                            >
                              <Image
                                src={photoAfter.src}
                                alt={photoAfter.caption}
                                width={1400}
                                height={1050}
                                className="max-h-[480px] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                              />
                            </button>
                            <figcaption className="border-t border-[#B3B3B3]/50 px-4 py-3 font-garamond text-[15px] leading-snug text-[#000000]/75 sm:px-5">
                              {photoAfter.caption}
                            </figcaption>
                          </figure>
                        )}
                      </div>
                    );
                  })}

                  {/* Render any extra photos beyond paragraph count */}
                  {selectedEntry.photos
                    .slice(selectedEntry.paragraphs.length)
                    .map((extraPhoto) => (
                      <figure
                        key={extraPhoto.src}
                        className="overflow-hidden rounded-xl border border-[#B3B3B3] bg-[#F7F7F7]"
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedPhoto(extraPhoto)}
                          aria-label={`Expand photo: ${extraPhoto.caption}`}
                          className="group block w-full overflow-hidden bg-[#000000]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer"
                        >
                          <Image
                            src={extraPhoto.src}
                            alt={extraPhoto.caption}
                            width={1400}
                            height={1050}
                            className="max-h-[480px] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                          />
                        </button>
                        <figcaption className="border-t border-[#B3B3B3]/50 px-4 py-3 font-garamond text-[15px] leading-snug text-[#000000]/75 sm:px-5">
                          {extraPhoto.caption}
                        </figcaption>
                      </figure>
                    ))}

                  {/* Clean upcoming placeholder note when no photos exist yet */}
                  {selectedEntry.photos.length === 0 && (
                    <div className="flex min-h-[140px] flex-col items-center justify-center rounded-xl border border-dashed border-[#B3B3B3] bg-[#F7F7F7] px-6 py-8 text-center">
                      <span
                        aria-hidden="true"
                        className="font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32]"
                      >
                        {"///"}
                      </span>
                      <p className="mt-2 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#000000]/75">
                        {selectedEntry.emptyPhotoNote ??
                          "Field photos to be added"}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Lightbox for Expanded Field Photo */}
      <AnimatePresence>
        {expandedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#000000]/92 p-5"
            onClick={() => setExpandedPhoto(null)}
          >
            <div
              className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-xl border border-[#B3B3B3]/40 bg-[#000000]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={expandedPhoto.src}
                alt={expandedPhoto.caption}
                width={1400}
                height={1050}
                className="max-h-[78vh] w-auto object-contain"
              />
              <p className="border-t border-[#333333] bg-[#0A0A0A] px-5 py-3 font-garamond text-base text-[#FFFFFF]/90">
                {expandedPhoto.caption}
              </p>
              <button
                type="button"
                onClick={() => setExpandedPhoto(null)}
                aria-label="Close expanded photo"
                className="absolute right-3 top-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#FFFFFF]/30 bg-[#000000]/80 font-doto text-xs font-bold text-[#FFFFFF] hover:bg-[#E61E32] cursor-pointer"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
