import Link from "next/link";
import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";
import { VenturesHomeGrid } from "@/components/ui/VenturesHomeGrid";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";
import { PROFILE } from "@/data/profile";
import { VENTURES } from "@/data/ventures";
import {
  RESEARCH_STUDIES,
  PROFESSIONAL_MEMBERSHIPS,
  CONFERENCES_AND_WORKSHOPS,
} from "@/data/research";
import { HACKATHONS_AND_RECOGNITION } from "@/data/hackathons";
import { FLAGSHIP_BOOK } from "@/data/books";

export default function HomePage() {
  const featuredVentures = VENTURES.filter((v) => v.featuredOnHome);
  const activeStudy = RESEARCH_STUDIES[0];
  const eanMembership = PROFESSIONAL_MEMBERSHIPS[0];
  const perizia = CONFERENCES_AND_WORKSHOPS[0];
  const maldaSchool = PROFILE.education[1];

  return (
    <SiteShell>
      {/* 1. Hero Section */}
      <section className="border-b border-[#B3B3B3]/60">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:gap-12">
            <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] sm:h-40 sm:w-40">
              <Image
                src={PROFILE.portrait}
                alt={PROFILE.name}
                width={320}
                height={320}
                priority
                className="h-full w-full object-cover grayscale contrast-125"
              />
            </div>

            <div>
              <h1 className="font-doto text-3xl font-extrabold tracking-[0.12em] text-[#000000] uppercase sm:text-5xl">
                {PROFILE.displayName}
              </h1>
              <p className="mt-2 font-garamond text-2xl italic text-[#000000]/85 sm:text-3xl">
                {PROFILE.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === "Email" ? undefined : "_blank"}
                    rel={
                      social.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="font-doto text-xs tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:decoration-[#E61E32]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Ventures (2x2 Interactive Logo Grid) */}
      <section className="border-b border-[#B3B3B3]/60">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="font-doto text-xs tracking-[0.14em] text-[#E61E32]">
                01
              </span>
              <h2 className="font-doto text-lg font-bold tracking-[0.1em] uppercase sm:text-xl">
                Selected Ventures
              </h2>
            </div>
            <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/55">
              Tap card for details
            </span>
          </div>

          <VenturesHomeGrid ventures={featuredVentures} />

          <div className="mt-6">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-doto text-xs tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 hover:decoration-[#000000]"
            >
              Explore all work &amp; hackathons →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Academic & Research Focus Strip */}
      <section className="border-b border-[#B3B3B3]/60">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-8 flex items-baseline gap-3">
            <span className="font-doto text-xs tracking-[0.14em] text-[#E61E32]">
              02
            </span>
            <h2 className="font-doto text-lg font-bold tracking-[0.1em] uppercase sm:text-xl">
              Academic &amp; Research Focus
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Active Systematic Review */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#B3B3B3] bg-[#FFFFFF] p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/65">
                    Active Systematic Review · {activeStudy.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E61E32] px-2.5 py-0.5 font-doto text-[10px] font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                    IN PROGRESS
                  </span>
                </div>
                <h3 className="mt-4 font-garamond text-xl leading-snug font-semibold text-[#000000]">
                  {activeStudy.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#000000]/75">
                  {activeStudy.note}
                </p>
              </div>
            </article>

            {/* EAN Student Membership */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/65">
                    Professional Membership
                  </span>
                  <span className="font-doto text-[11px] tracking-[0.1em] uppercase text-[#000000]">
                    Ref: {eanMembership.reference}
                  </span>
                </div>
                <h3 className="mt-4 font-garamond text-xl leading-snug font-semibold text-[#000000]">
                  {eanMembership.title} — {eanMembership.organization} (
                  {eanMembership.shortName})
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#000000]/75">
                  Validity: {eanMembership.validity}
                </p>
              </div>
            </article>
          </div>

          <div className="mt-6">
            <Link
              href="/research"
              className="inline-flex items-center gap-2 font-doto text-xs tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 hover:decoration-[#000000]"
            >
              View research, conferences &amp; certifications →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Milestones & Recognition Snapshot */}
      <section className="border-b border-[#B3B3B3]/60">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-8 flex items-baseline gap-3">
            <span className="font-doto text-xs tracking-[0.14em] text-[#E61E32]">
              03
            </span>
            <h2 className="font-doto text-lg font-bold tracking-[0.1em] uppercase sm:text-xl">
              Milestones &amp; Recognition
            </h2>
          </div>

          <ul className="divide-y divide-[#B3B3B3]/60 border-y border-[#B3B3B3]/60">
            {HACKATHONS_AND_RECOGNITION.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div>
                  <p className="text-lg font-medium text-[#000000]">
                    {item.title}
                  </p>
                  <p className="text-base text-[#000000]/75">{item.summary}</p>
                </div>
                <span className="shrink-0 font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/65">
                  {item.subtitle}
                </span>
              </li>
            ))}

            <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <p className="text-lg font-medium text-[#000000]">
                  {perizia.title}
                </p>
                <p className="text-base text-[#000000]/75">{perizia.details}</p>
              </div>
              <span className="shrink-0 font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/65">
                {perizia.role}
              </span>
            </li>

            <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <div>
                <p className="text-lg font-medium text-[#000000]">
                  {maldaSchool.institution}
                </p>
                <p className="text-base text-[#000000]/75">
                  {maldaSchool.highlights?.join(" · ")}
                </p>
              </div>
              <span className="shrink-0 font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/65">
                Board Distinctions
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* 5. Featured Book Banner */}
      <section>
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-8 flex items-baseline gap-3">
            <span className="font-doto text-xs tracking-[0.14em] text-[#E61E32]">
              04
            </span>
            <h2 className="font-doto text-lg font-bold tracking-[0.1em] uppercase sm:text-xl">
              Featured Book
            </h2>
          </div>

          <div className="rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] p-6 sm:p-8">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
              <div className="w-40 shrink-0 overflow-hidden rounded-xl border border-[#B3B3B3] bg-[#FFFFFF] sm:w-44">
                <Image
                  src={FLAGSHIP_BOOK.cover}
                  alt={FLAGSHIP_BOOK.title}
                  width={352}
                  height={528}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="flex-1">
                <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#E61E32]">
                  {FLAGSHIP_BOOK.rating}
                </span>
                <h3 className="mt-2 font-garamond text-3xl font-semibold text-[#000000]">
                  {FLAGSHIP_BOOK.title}
                </h3>
                <p className="mt-3 max-w-xl text-[17px] leading-[1.65] text-[#000000]/80">
                  {FLAGSHIP_BOOK.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <KnowMoreButton
                    href={FLAGSHIP_BOOK.links.amazonIndia}
                    external
                    label="Amazon India"
                  />
                  <a
                    href={FLAGSHIP_BOOK.links.pothiInternational}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#000000] bg-[#FFFFFF] px-4 py-2 font-doto text-xs tracking-wider uppercase text-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] transition-colors duration-200"
                  >
                    Pothi International ↗
                  </a>
                  <a
                    href={FLAGSHIP_BOOK.links.polarEbook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#000000] bg-[#FFFFFF] px-4 py-2 font-doto text-xs tracking-wider uppercase text-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] transition-colors duration-200"
                  >
                    Polar eBook ↗
                  </a>
                  <a
                    href={FLAGSHIP_BOOK.links.freeChapter1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#B3B3B3] bg-[#FFFFFF] px-4 py-2 font-doto text-xs tracking-wider uppercase text-[#000000] hover:border-[#000000] transition-colors duration-200"
                  >
                    Free Chapter 1 ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 font-doto text-xs tracking-[0.12em] uppercase text-[#000000] underline decoration-[#B3B3B3] underline-offset-4 hover:decoration-[#000000]"
            >
              Explore all 7 books →
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
