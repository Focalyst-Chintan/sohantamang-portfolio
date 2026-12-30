"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface MyStorySectionProps {
  showHeading?: boolean;
  headingTag?: "h1" | "h2";
}

export function MyStorySection({
  showHeading = true,
  headingTag = "h2",
}: MyStorySectionProps) {
  const [activeId, setActiveId] = useState<string>(PROFILE.story[0].id);
  const prefersReduced = useReducedMotion();
  const HeadingTag = headingTag;

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#B3B3B3]/60 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {showHeading && (
          <div className="mb-10 border-b border-[#B3B3B3]/60 pb-5 sm:mb-14">
            <HeadingTag className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl">
              MY STORY
            </HeadingTag>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Quiet Sticky Left Chapter Rail */}
          <div className="hidden lg:col-span-4 lg:block">
            <nav aria-label="Story chapters" className="sticky top-28">
              <ul className="space-y-4 border-l border-[#B3B3B3]/60">
                {PROFILE.story.map((chapter) => {
                  const isActive = activeId === chapter.id;
                  return (
                    <li key={chapter.id} className="relative pl-5">
                      {isActive && (
                        <motion.span
                          layoutId="story-active-bar"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { duration: 0.3, ease: EDITORIAL_EASE }
                          }
                          aria-hidden="true"
                          className="absolute inset-y-0 -left-[1.5px] w-[3px] bg-[#E61E32]"
                        />
                      )}
                      <a
                        href={`#${chapter.id}`}
                        onClick={() => setActiveId(chapter.id)}
                        className={`block py-1 font-garamond text-lg transition-colors duration-200 ${
                          isActive
                            ? "font-semibold text-[#000000]"
                            : "font-normal text-[#000000]/45 hover:text-[#000000]/80"
                        }`}
                      >
                        {chapter.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Right Scrolling Editorial Column */}
          <div className="lg:col-span-8 divide-y divide-[#B3B3B3]/60">
            {PROFILE.story.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                id={chapter.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                onViewportEnter={() => setActiveId(chapter.id)}
                transition={{
                  duration: 0.5,
                  ease: EDITORIAL_EASE,
                }}
                className={`scroll-mt-24 ${
                  idx === 0 ? "pb-10 sm:pb-14" : "py-10 sm:py-14"
                } ${idx === PROFILE.story.length - 1 ? "pb-0" : ""}`}
              >
                <h3 className="flex items-center gap-2.5 font-doto text-base font-bold tracking-[0.08em] uppercase text-[#000000] sm:text-lg">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2 w-2 shrink-0 rounded-full transition-colors duration-200 ${
                      activeId === chapter.id ? "bg-[#E61E32]" : "bg-[#B3B3B3]"
                    }`}
                  />
                  <span>{chapter.title}</span>
                </h3>
                <p className="mt-4 font-garamond text-[19px] leading-[1.72] text-[#000000]/85 sm:text-[21px]">
                  {chapter.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
