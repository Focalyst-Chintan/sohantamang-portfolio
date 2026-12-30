import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { MyStorySection } from "@/components/about/MyStorySection";
import { MaskedReveal } from "@/components/motion/MotionPrimitives";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "About | Sohan Tamang",
  description:
    "Background, story, and work of Sohan Tamang (The Medical Techie): creator, author, and builder pursuing MBBS at IPGME&R, Kolkata.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Sohan Tamang",
    description:
      "Background, story, and work of Sohan Tamang (The Medical Techie): creator, author, and builder pursuing MBBS at IPGME&R, Kolkata.",
    url: "https://www.sohantamang.com/about",
    images: [{ url: "/images/og-card.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Sohan Tamang",
    description:
      "Background, story, and work of Sohan Tamang (The Medical Techie): creator, author, and builder pursuing MBBS at IPGME&R, Kolkata.",
    images: ["/images/og-card.png"],
  },
};

const EXPLORE_LINKS = [
  { href: "/work", label: "Work & Ventures", meta: "Products & hackathons" },
  {
    href: "/research",
    label: "Research & Credentials",
    meta: "Clinical AI & EAN",
  },
  {
    href: "/groundwork",
    label: "Groundwork",
    meta: "Camps & blood donations",
  },
  { href: "/books", label: "Books & Writing", meta: "Memoir & 6 eBooks" },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      {/* Header Band (#FFFFFF Canvas) */}
      <section className="border-b border-[#B3B3B3]/60 bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-8">
              <MaskedReveal>
                <h1 className="font-doto text-4xl font-extrabold leading-[1.04] tracking-[0.04em] uppercase sm:text-6xl">
                  <span className="text-[#000000]">ABOUT </span>
                  <span className="text-[#E61E32]">SOHAN</span>
                </h1>
              </MaskedReveal>

              <MaskedReveal delay={0.1}>
                <p className="mt-5 max-w-2xl font-garamond text-xl leading-[1.55] text-[#000000]/75 sm:text-2xl">
                  {PROFILE.subtitle}. Content creator, author, and builder
                  pursuing MBBS at IPGME&amp;R, Kolkata.
                </p>
              </MaskedReveal>
            </div>

            <div className="md:col-span-4 md:flex md:justify-end">
              <div className="w-40 overflow-hidden rounded-2xl border border-[#B3B3B3] bg-[#F7F7F7] sm:w-48">
                <Image
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  width={900}
                  height={900}
                  priority
                  className="aspect-square h-auto w-full object-cover grayscale contrast-115"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section (Reusing MyStorySection without duplicate heading) */}
      <MyStorySection showHeading={false} />

      {/* Quick Explore Strip (#F7F7F7 Surface) */}
      <section
        aria-labelledby="explore-further-heading"
        className="border-b border-[#B3B3B3]/60 bg-[#F7F7F7]"
      >
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8 flex flex-col gap-2 border-b border-[#B3B3B3]/60 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="explore-further-heading"
              className="font-doto text-lg font-extrabold tracking-[0.1em] uppercase text-[#000000] sm:text-xl"
            >
              EXPLORE FURTHER
            </h2>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-doto text-xs tracking-[0.08em] text-[#000000]/80 underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:text-[#000000] hover:decoration-[#E61E32]"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-xl border border-[#B3B3B3] bg-[#FFFFFF] p-5 transition-colors duration-200 hover:border-[#000000]"
              >
                <div>
                  <span className="font-doto text-[11px] font-bold tracking-[0.12em] uppercase text-[#E61E32]">
                    {item.meta}
                  </span>
                  <p className="mt-2 font-garamond text-xl font-semibold text-[#000000]">
                    {item.label}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 font-doto text-[11px] font-bold tracking-[0.12em] uppercase text-[#000000]/75 transition-colors duration-200 group-hover:text-[#E61E32]">
                  Open →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#B3B3B3]/45 pt-6">
            {PROFILE.socials
              .filter((s) => s.label !== "Email")
              .map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-doto text-xs font-semibold tracking-[0.12em] uppercase text-[#000000]/75 underline decoration-[#B3B3B3] underline-offset-4 transition-colors duration-200 hover:text-[#000000] hover:decoration-[#E61E32]"
                >
                  {social.label} ↗
                </a>
              ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
