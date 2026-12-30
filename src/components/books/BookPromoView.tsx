"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { FlagshipBook } from "@/data/books";
import type { SocialLink } from "@/data/profile";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";
import {
  EDITORIAL_EASE,
  MaskedReveal,
  ScrollReveal,
} from "@/components/motion/MotionPrimitives";

interface BookPromoViewProps {
  book: FlagshipBook;
  portrait: string;
  socials: readonly SocialLink[];
}

function ExternalArrowIcon() {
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

function FiveStarRow() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="#E61E32"
          aria-hidden="true"
        >
          <path d="M12 2.5l2.93 5.94 6.56.95-4.75 4.63 1.12 6.53L12 17.46 6.14 20.55l1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

function PurchaseButtonRow({ book }: { book: FlagshipBook }) {
  const secondaryLinks = [
    { label: "eBook Download", href: book.links.polarEbook },
    { label: "Paperback International", href: book.links.pothiInternational },
    { label: "Chapter One", href: book.links.freeChapter1 },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      <KnowMoreButton
        href={book.links.amazonIndia}
        external
        label="Amazon India"
        ariaLabel="Buy I Am Not Done Yet paperback on Amazon India"
      />

      {secondaryLinks.map((action) => (
        <a
          key={action.label}
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#000000] bg-[#FFFFFF] px-5 py-2.5 font-doto text-xs font-medium tracking-wider uppercase text-[#000000] transition-colors duration-200 hover:bg-[#000000] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
        >
          <span>{action.label}</span>
          <ExternalArrowIcon />
        </a>
      ))}
    </div>
  );
}

export function BookPromoView({
  book,
  portrait,
  socials,
}: BookPromoViewProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const coverY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const publicSocials = socials.filter((s) => s.label !== "Email");

  return (
    <>
      {/* Section A: High-Impact Book Hero (#FFFFFF Canvas) */}
      <section
        ref={heroRef}
        className="border-b border-[#B3B3B3]/60 bg-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Cover First on Mobile for Instant Recognition from Instagram */}
            <div
              className="flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
              style={{ perspective: 1000 }}
            >
              <motion.div
                style={prefersReduced ? undefined : { y: coverY }}
                whileHover={
                  prefersReduced
                    ? undefined
                    : { y: -6, rotateY: -5, rotateX: 2 }
                }
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="w-60 overflow-hidden rounded-2xl border border-[#000000]/85 bg-[#FFFFFF] shadow-xl sm:w-72 lg:w-80"
              >
                <Image
                  src={book.cover}
                  alt={book.title}
                  width={640}
                  height={905}
                  priority
                  className="h-auto w-full object-cover"
                />
              </motion.div>
            </div>

            {/* Hero Copy & Primary Conversion Buttons */}
            <div className="lg:order-1 lg:col-span-7">
              <MaskedReveal>
                <p className="font-doto text-xs font-extrabold tracking-[0.16em] uppercase text-[#E61E32]">
                  A MEMOIR BY SOHAN TAMANG
                </p>
              </MaskedReveal>

              <MaskedReveal delay={0.06}>
                <h1 className="mt-3 font-doto text-4xl font-extrabold leading-[1.03] tracking-[0.03em] uppercase text-[#000000] sm:text-6xl">
                  I AM NOT DONE YET
                </h1>
              </MaskedReveal>

              <MaskedReveal delay={0.12}>
                <p className="mt-4 font-garamond text-2xl font-medium text-[#000000]/80 sm:text-3xl">
                  {book.subtitle}
                </p>
              </MaskedReveal>

              {/* Rating Badge + Genre Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E61E32] bg-[#FFFFFF] px-3.5 py-1.5 font-doto text-xs font-extrabold tracking-[0.12em] uppercase text-[#E61E32]">
                  {book.rating}
                </span>

                {book.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-[#B3B3B3] bg-[#F7F7F7] px-3 py-1.5 font-doto text-[10px] font-semibold tracking-[0.1em] uppercase text-[#000000]"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Hook Line */}
              <p className="mt-7 border-l-2 border-[#E61E32] pl-4 font-garamond text-xl leading-[1.6] text-[#000000] sm:text-2xl">
                {book.hook}
              </p>

              {/* Primary Conversion Row */}
              <div className="mt-8">
                <PurchaseButtonRow book={book} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: About the Book (#000000 Full-Bleed Dark Editorial Band) */}
      <section
        aria-labelledby="about-book-heading"
        className="bg-[#000000] text-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <ScrollReveal className="border-b border-[#333333] pb-8">
            <span
              aria-hidden="true"
              className="mb-3 block font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32]"
            >
              {"///"}
            </span>
            <h2
              id="about-book-heading"
              className="font-doto text-3xl font-extrabold leading-[1.08] tracking-[0.04em] uppercase sm:text-5xl"
            >
              <span className="text-[#FFFFFF]">ABOUT </span>
              <span className="text-[#E61E32]">THE BOOK</span>
            </h2>
          </ScrollReveal>

          <div className="mt-10 max-w-3xl space-y-6">
            {book.aboutParagraphs.map((paragraph, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.06}>
                <p className="font-garamond text-[20px] leading-[1.72] text-[#FFFFFF]/88 sm:text-[22px]">
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}
          </div>

          {/* 3-Stat Hairline Strip */}
          <ScrollReveal delay={0.18} className="mt-14">
            <div className="grid grid-cols-1 divide-y divide-[#333333] rounded-2xl border border-[#333333] bg-[#0A0A0A] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-6 sm:p-7">
                <p className="font-doto text-2xl font-extrabold tracking-[0.06em] text-[#E61E32] sm:text-3xl">
                  4.8 / 5
                </p>
                <p className="mt-2 font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3]">
                  Amazon Reader Rating
                </p>
              </div>
              <div className="p-6 sm:p-7">
                <p className="font-doto text-2xl font-extrabold tracking-[0.04em] uppercase text-[#FFFFFF] sm:text-3xl">
                  Chapter One
                </p>
                <p className="mt-2 font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3]">
                  Free Sample Available
                </p>
              </div>
              <div className="p-6 sm:p-7">
                <p className="font-doto text-2xl font-extrabold tracking-[0.04em] uppercase text-[#FFFFFF] sm:text-3xl">
                  Paperback &amp; eBook
                </p>
                <p className="mt-2 font-doto text-[11px] tracking-[0.12em] uppercase text-[#B3B3B3]">
                  India &amp; Worldwide
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section C: Reader Reviews (#FFFFFF Canvas) */}
      <section aria-labelledby="reviews-heading" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-10 border-b border-[#B3B3B3]/60 pb-6">
            <h2
              id="reviews-heading"
              className="font-doto text-2xl font-extrabold tracking-[0.08em] uppercase text-[#000000] sm:text-3xl"
            >
              READER REVIEWS
            </h2>
            <p className="mt-2.5 font-garamond text-xl text-[#000000]/75">
              Unfiltered reactions from readers who picked up the book.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {book.reviews.map((review, idx) => (
              <ScrollReveal key={review.id} delay={Math.min(idx * 0.06, 0.24)}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 transition-colors duration-200 hover:border-[#000000] sm:p-8">
                  <div>
                    <FiveStarRow />
                    <blockquote className="mt-5 font-garamond text-[19px] leading-[1.68] text-[#000000]/90">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 flex items-baseline justify-between gap-3 border-t border-[#B3B3B3]/50 pt-4">
                    <p className="font-garamond text-lg font-semibold text-[#000000]">
                      {review.author}
                    </p>
                    <span className="font-doto text-[10px] font-bold tracking-[0.12em] uppercase text-[#000000]/60">
                      {review.badge}
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section D: About the Author (#F7F7F7 Subtle Editorial Band) */}
      <section
        aria-labelledby="about-author-heading"
        className="border-y border-[#B3B3B3]/60 bg-[#F7F7F7]"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <ScrollReveal>
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
              <div className="flex justify-center md:col-span-4 md:justify-start">
                <div className="w-56 overflow-hidden rounded-2xl border border-[#B3B3B3] bg-[#FFFFFF] sm:w-64">
                  <Image
                    src={portrait}
                    alt="Sohan Tamang"
                    width={520}
                    height={650}
                    className="h-auto w-full object-cover grayscale contrast-115"
                  />
                </div>
              </div>

              <div className="md:col-span-8">
                <h2
                  id="about-author-heading"
                  className="font-doto text-xl font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-2xl"
                >
                  ABOUT THE AUTHOR
                </h2>

                <p className="mt-5 font-garamond text-[19px] leading-[1.72] text-[#000000]/85 sm:text-[20px]">
                  Sohan Tamang is a content creator, author, and storyteller
                  pursuing MBBS at IPGME&amp;R &amp; SSKM Hospital, Kolkata,
                  while building software and ventures on the side. Known across
                  social media for series like 20 Lessons at 20, If We Were on a
                  Walk Right Now, Letters to My Future Self, and Between You
                  &amp; Me, he writes with one conviction: some stories are
                  worth sharing.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#B3B3B3]/50 pt-5">
                  <Link
                    href="/#about"
                    className="inline-flex min-h-[44px] items-center font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:decoration-[#E61E32]"
                  >
                    More about Sohan →
                  </Link>

                  <Link
                    href="/books"
                    className="inline-flex min-h-[44px] items-center font-doto text-xs font-bold tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:decoration-[#E61E32]"
                  >
                    Explore all 7 books →
                  </Link>

                  {publicSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 font-doto text-[11px] font-semibold tracking-[0.12em] uppercase text-[#000000]/75 underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:text-[#000000] hover:decoration-[#E61E32]"
                    >
                      <span>{social.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section E: Final Purchase CTA Band (#FFFFFF Canvas) */}
      <section aria-labelledby="closing-cta-heading" className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <ScrollReveal>
            <div className="rounded-2xl border border-[#000000] bg-[#FFFFFF] p-7 sm:p-12">
              <span
                aria-hidden="true"
                className="mb-3 block font-doto text-xs font-extrabold tracking-[0.18em] text-[#E61E32]"
              >
                {"///"}
              </span>
              <h2
                id="closing-cta-heading"
                className="max-w-2xl font-garamond text-2xl font-semibold leading-snug text-[#000000] sm:text-4xl"
              >
                Start with Chapter One for free, or grab your copy today.
              </h2>

              <div className="mt-8">
                <PurchaseButtonRow book={book} />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
