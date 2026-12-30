"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { FlagshipBook } from "@/data/books";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";
import {
  EDITORIAL_EASE,
  ScrollReveal,
} from "@/components/motion/MotionPrimitives";

function InternalArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function SecondaryArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function FeaturedBookSection({ book }: { book: FlagshipBook }) {
  const prefersReduced = useReducedMotion();

  const primaryAction = book.actions[0];
  const secondaryActions = book.actions.slice(1);

  return (
    <section className="bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Clean Section Header (No Numbers) */}
        <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
          <h2 className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl">
            FEATURED BOOK
          </h2>
          <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#E61E32]">
            {book.rating}
          </span>
        </div>

        {/* Elevated Editorial Book Showcase */}
        <ScrollReveal>
          <div className="rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
              {/* Book Cover with Subtle 3D Tilt on Hover */}
              <div
                className="md:col-span-4 flex justify-center md:justify-start"
                style={{ perspective: 900 }}
              >
                <motion.div
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { rotateY: -6, rotateX: 3, scale: 1.02 }
                  }
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="w-48 sm:w-56 overflow-hidden rounded-xl border border-[#000000]/80 bg-[#FFFFFF] shadow-md"
                >
                  <Image
                    src={book.cover}
                    alt={book.title}
                    width={448}
                    height={634}
                    className="h-auto w-full object-cover"
                  />
                </motion.div>
              </div>

              {/* Book Details & 4 Exact CTAs (Zero Italics) */}
              <div className="md:col-span-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-doto text-3xl sm:text-4xl font-extrabold tracking-[0.04em] text-[#E61E32] leading-none">
                    4.8 / 5
                  </span>
                  <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#000000]/65">
                    ON AMAZON
                  </span>
                </div>
                <h3 className="mt-3 font-garamond text-3xl font-semibold text-[#000000] sm:text-4xl">
                  {book.title}
                </h3>
                <p className="mt-1.5 font-garamond text-xl font-medium text-[#000000]/70">
                  {book.subtitle}
                </p>
                <p className="mt-3.5 max-w-xl font-garamond text-[19px] leading-[1.68] text-[#000000]/80">
                  {book.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {primaryAction && (
                    <KnowMoreButton
                      href={primaryAction.href}
                      external
                      label={primaryAction.label}
                    />
                  )}

                  <Link
                    href={book.promoPath}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E61E32] bg-[#FFFFFF] px-5 py-2.5 font-doto text-xs font-bold tracking-wider uppercase text-[#E61E32] transition-colors duration-200 hover:bg-[#E61E32] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
                  >
                    <span>Know More</span>
                    <InternalArrowIcon />
                  </Link>

                  {secondaryActions.map((action) => (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#000000] bg-[#FFFFFF] px-5 py-2.5 font-doto text-xs font-medium tracking-wider uppercase text-[#000000] transition-colors duration-200 hover:bg-[#000000] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
                    >
                      <span>{action.label}</span>
                      <SecondaryArrowIcon />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-8">
          <Link
            href="/books"
            className="inline-flex items-center gap-2 font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:decoration-[#E61E32]"
          >
            Explore all 7 books →
          </Link>
        </div>
      </div>
    </section>
  );
}
