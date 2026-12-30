"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE, type StoryChapter } from "@/data/profile";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

function renderChapterBody(chapter: StoryChapter) {
  if (!chapter.emphasisTitle) return chapter.body;
  const parts = chapter.body.split(chapter.emphasisTitle);
  if (parts.length !== 2) return chapter.body;
  return (
    <>
      {parts[0]}
      <em className="italic">{chapter.emphasisTitle}</em>
      {parts[1]}
    </>
  );
}

export function AboutStorySection() {
  const [activeIndex, setActiveIndex] = useState<string>("01");
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#B3B3B3]/60 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Section Eyebrow */}
        <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5 sm:mb-14">
          <div className="flex items-baseline gap-3">
            <span className="font-doto text-xs font-bold tracking-[0.14em] text-[#E61E32]">
              01
            </span>
            <h2 className="font-doto text-lg font-bold tracking-[0.1em] uppercase sm:text-2xl">
              About / My Story
            </h2>
          </div>
          <span className="hidden sm:inline font-doto text-[11px] tracking-[0.14em] uppercase text-[#000000]/50">
            Three Chapters
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Sticky Left Index Column */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28">
              <p className="font-doto text-[11px] tracking-[0.14em] uppercase text-[#000000]/50">
                Chapter Index
              </p>

              {/* Oversized Active Numeral */}
              <div className="mt-4 overflow-hidden">
                <motion.span
                  key={activeIndex}
                  initial={prefersReduced ? false : { y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="block font-doto text-7xl font-extrabold leading-none tracking-[0.04em] text-[#000000]"
                >
                  {activeIndex}
                </motion.span>
              </div>

              {/* Chapter Quick-Jump Rail */}
              <ol className="mt-8 space-y-3 border-l border-[#B3B3B3]/70 pl-4">
                {PROFILE.story.map((chapter) => {
                  const isActive = activeIndex === chapter.index;
                  return (
                    <li key={chapter.index}>
                      <a
                        href={`#story-${chapter.index}`}
                        onClick={() => setActiveIndex(chapter.index)}
                        className={`group flex items-baseline gap-3 py-1 transition-all duration-200 ${
                          isActive
                            ? "opacity-100 translate-x-1"
                            : "opacity-45 hover:opacity-80"
                        }`}
                      >
                        <span
                          className={`font-doto text-xs font-bold tracking-[0.12em] ${
                            isActive ? "text-[#E61E32]" : "text-[#000000]"
                          }`}
                        >
                          {chapter.index}
                        </span>
                        <span className="font-garamond text-base font-medium text-[#000000]">
                          {chapter.title}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right Scrolling Editorial Column */}
          <div className="lg:col-span-8 divide-y divide-[#B3B3B3]/60">
            {PROFILE.story.map((chapter, idx) => {
              const isActive = activeIndex === chapter.index;
              return (
                <motion.article
                  key={chapter.index}
                  id={`story-${chapter.index}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.45 }}
                  onViewportEnter={() => setActiveIndex(chapter.index)}
                  transition={{
                    duration: 0.55,
                    delay: idx === 0 ? 0 : 0.04,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`scroll-mt-24 ${
                    idx === 0 ? "pb-10 sm:pb-14" : "py-10 sm:py-14"
                  } ${idx === PROFILE.story.length - 1 ? "pb-0" : ""}`}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
                    <span
                      className={`font-doto text-4xl font-extrabold leading-none tracking-[0.06em] transition-colors duration-300 sm:text-5xl lg:text-3xl ${
                        isActive ? "text-[#E61E32]" : "text-[#000000]"
                      }`}
                    >
                      {chapter.index}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-doto text-base font-bold tracking-[0.08em] uppercase text-[#000000] sm:text-lg">
                        {chapter.title}
                      </h3>
                      <p className="mt-4 font-garamond text-[19px] leading-[1.72] text-[#000000]/85 sm:text-[21px]">
                        {renderChapterBody(chapter)}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
