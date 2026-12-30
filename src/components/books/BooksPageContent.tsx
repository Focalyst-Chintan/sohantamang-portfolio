"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { FlagshipBook, ProductivityBook } from "@/data/books";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";
import {
  EDITORIAL_EASE,
  MaskedReveal,
  ScrollReveal,
} from "@/components/motion/MotionPrimitives";

interface BooksPageContentProps {
  flagshipBook: FlagshipBook;
  bundle: {
    title: string;
    description: string;
    checkoutUrl: string;
  };
  productivityBooks: ProductivityBook[];
  resourcesUrl: string;
}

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
      strokeWidth="2.1"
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

export function BooksPageContent({
  flagshipBook,
  bundle,
  productivityBooks,
  resourcesUrl,
}: BooksPageContentProps) {
  const prefersReduced = useReducedMotion();

  const primaryAction = flagshipBook.actions[0];
  const secondaryActions = flagshipBook.actions.slice(1);

  return (
    <>
      {/* Header Band (#FFFFFF Canvas) */}
      <section className="border-b border-[#B3B3B3]/60 bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <MaskedReveal>
            <h1 className="font-doto text-4xl font-extrabold leading-[1.04] tracking-[0.04em] uppercase sm:text-6xl">
              <span className="text-[#000000]">BOOKS &amp; </span>
              <span className="text-[#E61E32]">WRITING</span>
            </h1>
          </MaskedReveal>

          <MaskedReveal delay={0.1}>
            <p className="mt-5 max-w-2xl font-garamond text-xl leading-[1.55] text-[#000000]/75 sm:text-2xl">
              One published memoir and six short, science-backed guides on
              focus, habits, and learning.
            </p>
          </MaskedReveal>
        </div>
      </section>

      {/* Section A: Flagship Memoir (#FFFFFF Canvas) */}
      <section aria-labelledby="memoir-heading" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
            <h2
              id="memoir-heading"
              className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl"
            >
              FLAGSHIP MEMOIR
            </h2>
            <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#E61E32]">
              {flagshipBook.rating}
            </span>
          </div>

          <ScrollReveal>
            <div className="rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
                {/* Cover with Subtle Hover Lift */}
                <div
                  className="flex justify-center md:col-span-4 md:justify-start"
                  style={{ perspective: 900 }}
                >
                  <motion.div
                    whileHover={
                      prefersReduced
                        ? undefined
                        : { y: -6, rotateY: -5, rotateX: 2 }
                    }
                    transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                    className="w-48 overflow-hidden rounded-xl border border-[#000000]/80 bg-[#FFFFFF] shadow-md sm:w-56"
                  >
                    <Image
                      src={flagshipBook.cover}
                      alt={flagshipBook.title}
                      width={448}
                      height={634}
                      priority
                      className="h-auto w-full object-cover"
                    />
                  </motion.div>
                </div>

                {/* Details + Exact 4 Buttons */}
                <div className="md:col-span-8">
                  <div className="flex items-baseline gap-3">
                    <span className="font-doto text-3xl font-extrabold leading-none tracking-[0.04em] text-[#E61E32] sm:text-4xl">
                      4.8 / 5
                    </span>
                    <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#000000]/65">
                      ON AMAZON
                    </span>
                  </div>

                  <h3 className="mt-3 font-garamond text-3xl font-semibold text-[#000000] sm:text-4xl">
                    {flagshipBook.title}
                  </h3>

                  <p className="mt-1.5 font-garamond text-xl font-medium text-[#000000]/70">
                    {flagshipBook.subtitle}
                  </p>

                  <p className="mt-3.5 max-w-xl font-garamond text-[19px] leading-[1.68] text-[#000000]/80">
                    {flagshipBook.description}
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
                      href={flagshipBook.promoPath}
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
        </div>
      </section>

      {/* Section B: Full-Bleed Dark Contrast Bundle Banner (#000000 bg) */}
      <section
        aria-labelledby="bundle-heading"
        className="bg-[#000000] text-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <ScrollReveal>
            <div className="flex flex-col gap-8 rounded-2xl border border-[#333333] bg-[#0A0A0A] p-7 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span
                  aria-hidden="true"
                  className="mb-3 block font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32]"
                >
                  {"///"}
                </span>
                <p className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#E61E32]">
                  COMPLETE DIGITAL EDITION
                </p>
                <h2
                  id="bundle-heading"
                  className="mt-3 font-doto text-2xl font-extrabold leading-[1.12] tracking-[0.04em] uppercase text-[#FFFFFF] sm:text-4xl"
                >
                  {bundle.title}
                </h2>
                <p className="mt-4 font-garamond text-xl leading-[1.6] text-[#B3B3B3]">
                  {bundle.description}
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={bundle.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#FFFFFF] pl-6 pr-3.5 py-2.5 font-doto text-xs font-extrabold tracking-wider uppercase text-[#000000] transition-colors duration-200 hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
                >
                  <span>Get Complete Bundle</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E61E32] text-[#FFFFFF] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section C: The 6-Book Productivity System Grid (#FFFFFF Canvas) */}
      <section
        aria-labelledby="system-books-heading"
        className="bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-[#B3B3B3]/60 pb-5">
            <h2
              id="system-books-heading"
              className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl"
            >
              THE 6-BOOK PRODUCTIVITY SYSTEM
            </h2>
            <span className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#000000]/55">
              {productivityBooks.length} EBOOKS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productivityBooks.map((book, idx) => (
              <ScrollReveal key={book.id} delay={Math.min(idx * 0.05, 0.25)}>
                <article className="group/card flex h-full flex-col justify-between rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 transition-colors duration-200 hover:border-[#000000]">
                  <div>
                    <div className="flex justify-center rounded-xl border border-[#B3B3B3]/60 bg-[#FFFFFF] p-5">
                      <div className="w-36 overflow-hidden rounded-lg border border-[#000000]/75 shadow-sm transition-transform duration-300 ease-out group-hover/card:-translate-y-1 sm:w-40">
                        <Image
                          src={book.cover}
                          alt={book.title}
                          width={320}
                          height={452}
                          className="h-auto w-full object-cover"
                        />
                      </div>
                    </div>

                    <h3 className="mt-5 font-garamond text-2xl font-semibold text-[#000000]">
                      {book.title}
                    </h3>

                    <p className="mt-2.5 font-garamond text-[17px] leading-[1.65] text-[#000000]/80">
                      {book.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#B3B3B3]/45 pt-5">
                    <KnowMoreButton
                      href={book.checkoutUrl}
                      external
                      label="eBook Download"
                      ariaLabel={`Download eBook: ${book.title}`}
                      className="w-full justify-between"
                    />
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Section D: Additional Free Resources Strip */}
          <ScrollReveal className="mt-14">
            <div className="flex flex-col gap-5 rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#E61E32]">
                  FREE LIBRARY
                </p>
                <h3 className="mt-1.5 font-garamond text-2xl font-semibold text-[#000000]">
                  Chintan Resource Library
                </h3>
                <p className="mt-1 font-garamond text-[17px] text-[#000000]/75">
                  Free study templates, checklists, and reading guides.
                </p>
              </div>

              <a
                href={resourcesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#000000] bg-[#FFFFFF] px-5 py-2.5 font-doto text-xs font-bold tracking-wider uppercase text-[#000000] transition-colors duration-200 hover:bg-[#000000] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
              >
                <span>Open Resources</span>
                <SecondaryArrowIcon />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
