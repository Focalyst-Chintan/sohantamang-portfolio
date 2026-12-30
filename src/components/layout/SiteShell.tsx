"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { PROFILE } from "@/data/profile";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

const HEADER_NAV_ITEMS = [
  { href: "/", label: "HOME" },
  { href: "/#about", label: "ABOUT" },
  { href: "/work", label: "WORK" },
  { href: "/research", label: "RESEARCH" },
  { href: "/groundwork", label: "GROUNDWORK" },
  { href: "/books", label: "BOOKS" },
] as const;

const OVERLAY_NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/groundwork", label: "Groundwork" },
  { href: "/books", label: "Books" },
] as const;

const MOBILE_DOCK_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/groundwork", label: "Groundwork" },
  { href: "/books", label: "Books" },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/#about") return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function RailSocialIcon({ label }: { label: string }) {
  switch (label) {
    case "Email":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "YouTube":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    default:
      return null;
  }
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#000000] lg:pl-14">
        {/* Desktop Swiss Architectural Left Vertical Rail */}
        <aside
          aria-label="Scroll progress and social links"
          className="fixed inset-y-0 left-0 z-40 hidden w-14 flex-col items-center justify-between border-r border-[#B3B3B3]/50 bg-[#FFFFFF] py-5 lg:flex"
        >
          {/* Top: Geometric Scroll-Progress Ring */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            title="Scroll to top"
            className="group relative flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              className="-rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="16"
                cy="16"
                r="13"
                fill="none"
                stroke="#B3B3B3"
                strokeOpacity="0.45"
                strokeWidth="1.25"
              />
              <motion.circle
                cx="16"
                cy="16"
                r="13"
                fill="none"
                stroke="#E61E32"
                strokeWidth="1.75"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
              />
            </svg>
            <span
              aria-hidden="true"
              className="absolute h-1.5 w-1.5 rounded-full bg-[#000000] transition-colors duration-200 group-hover:bg-[#E61E32]"
            />
          </button>

          {/* Center: Vertical Nameplate */}
          <div
            aria-hidden="true"
            className="hidden xl:flex flex-col items-center gap-3"
          >
            <span className="h-10 w-px bg-[#B3B3B3]/50" />
            <span
              className="font-doto text-[9px] tracking-[0.22em] uppercase text-[#000000]/45"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              SOHAN TAMANG
            </span>
            <span className="h-10 w-px bg-[#B3B3B3]/50" />
          </div>

          {/* Bottom: Vertical Social Icons */}
          <div className="flex flex-col items-center gap-3.5">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label === "Email" ? undefined : "_blank"}
                rel={
                  social.label === "Email" ? undefined : "noopener noreferrer"
                }
                aria-label={social.label}
                title={social.label}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#000000]/75 transition-colors duration-200 hover:bg-[#F7F7F7] hover:text-[#E61E32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
              >
                <RailSocialIcon label={social.label} />
              </a>
            ))}
          </div>
        </aside>

        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 border-b border-[#B3B3B3]/40 bg-[#FFFFFF]/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
            <Link
              href="/"
              className="font-doto text-sm sm:text-base font-extrabold tracking-[0.14em] text-[#000000] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E61E32]"
            >
              {PROFILE.displayName}
            </Link>

            <div className="flex items-center gap-5 lg:gap-7">
              <nav
                aria-label="Primary navigation"
                className="hidden md:flex items-center gap-5 lg:gap-6"
              >
                {HEADER_NAV_ITEMS.map((item) => {
                  const active = isRouteActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`relative py-1 font-doto text-[11px] tracking-[0.12em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E61E32] ${
                        active
                          ? "text-[#000000] font-bold"
                          : "text-[#000000]/65 hover:text-[#000000]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {active && (
                          <span
                            aria-hidden="true"
                            className="inline-block h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                          />
                        )}
                        <span>{item.label}</span>
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="fullscreen-nav-overlay"
                aria-label="Open navigation menu"
                className="inline-flex min-h-[40px] sm:min-h-[42px] items-center gap-2.5 rounded-full bg-[#000000] px-4 sm:px-5 py-2 font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#FFFFFF] transition-colors duration-200 hover:bg-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer"
              >
                <span>Menu</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-1.5 w-1.5 rounded-full bg-[#E61E32]"
                />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Monochrome Editorial Footer */}
        <footer className="border-t border-[#B3B3B3]/60 bg-[#FFFFFF] pb-28 pt-14 md:pb-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="font-doto text-sm font-extrabold tracking-[0.14em] uppercase">
                  {PROFILE.displayName}
                </p>
                <p className="mt-1.5 font-garamond text-lg text-[#000000]/75">
                  {PROFILE.subtitle}
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-3 inline-block text-sm underline decoration-[#B3B3B3] underline-offset-4 hover:decoration-[#E61E32] transition-colors duration-200"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div>
                <p className="font-doto text-[11px] tracking-[0.14em] uppercase text-[#000000]/55">
                  Navigation
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  {OVERLAY_NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:underline decoration-[#B3B3B3] underline-offset-4"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-doto text-[11px] tracking-[0.14em] uppercase text-[#000000]/55">
                  Follow
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {PROFILE.socials
                    .filter((s) => s.label !== "Email")
                    .map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:underline decoration-[#B3B3B3] underline-offset-4"
                        >
                          <span>{social.label}</span>
                          <span aria-hidden="true" className="text-xs">
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-2 border-t border-[#B3B3B3]/45 pt-6 text-xs text-[#000000]/60 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Sohan Tamang</p>
              <p className="font-doto tracking-[0.14em] uppercase">
                Medical · Tech · Creative
              </p>
            </div>
          </div>
        </footer>

        {/* Mobile Floating Pill Bottom Navigation Dock */}
        <nav
          aria-label="Mobile navigation"
          className="fixed bottom-[max(0.85rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-[calc(100vw-20px)] max-w-[396px] -translate-x-1/2 md:hidden"
        >
          <div className="flex items-center justify-between rounded-full border border-[#B3B3B3]/25 bg-[#000000] p-1.5 shadow-md">
            {MOBILE_DOCK_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex min-h-[44px] flex-1 items-center justify-center rounded-full px-1.5 font-doto text-[10px] tracking-[0.04em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] ${
                    active
                      ? "text-[#000000] font-bold"
                      : "text-[#B3B3B3] hover:text-[#FFFFFF]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-nav-active-pill"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#FFFFFF]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1 truncate">
                    {active && (
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#E61E32]"
                      />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Full-Screen Animated #000000 Navigation Overlay */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="fullscreen-nav-overlay"
              role="dialog"
              aria-modal="true"
              aria-label="Full-screen navigation"
              initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#000000] text-[#FFFFFF]"
            >
              {/* Overlay Header */}
              <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#B3B3B3]/25 px-5 py-4 sm:px-8">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="font-doto text-sm sm:text-base font-extrabold tracking-[0.14em] uppercase text-[#FFFFFF]"
                >
                  {PROFILE.displayName}
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B3B3B3]/45 bg-[#000000] px-5 py-2 font-doto text-[11px] font-bold tracking-[0.14em] uppercase text-[#FFFFFF] transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer"
                >
                  <span>Close</span>
                  <span aria-hidden="true">✕</span>
                </button>
              </div>

              {/* Oversized Stacked Navigation Rows (Clean, No Numbers) */}
              <nav
                aria-label="Full-screen site navigation"
                className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-8 sm:px-8"
              >
                <ul className="divide-y divide-[#B3B3B3]/25 border-y border-[#B3B3B3]/25">
                  {OVERLAY_NAV_ITEMS.map((item, idx) => {
                    const active = isRouteActive(pathname, item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{
                          duration: 0.36,
                          delay: 0.06 + idx * 0.045,
                          ease: EDITORIAL_EASE,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-center justify-between gap-4 py-4 sm:py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32]"
                        >
                          <div className="flex items-center gap-3">
                            {active && (
                              <span
                                aria-hidden="true"
                                className="inline-block h-2 w-2 rounded-full bg-[#E61E32]"
                              />
                            )}
                            <span className="font-doto text-2xl font-bold tracking-[0.06em] uppercase text-[#FFFFFF] transition-transform duration-200 group-hover:translate-x-2 sm:text-4xl lg:text-5xl">
                              {item.label}
                            </span>
                          </div>

                          <span
                            aria-hidden="true"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B3B3B3]/45 text-[#FFFFFF] transition-all duration-200 group-hover:border-[#E61E32] group-hover:bg-[#E61E32] group-hover:text-[#FFFFFF] sm:h-12 sm:w-12"
                          >
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Overlay Footer Bar */}
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 border-t border-[#B3B3B3]/25 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8">
                <div>
                  <p className="font-garamond text-base text-[#B3B3B3]">
                    Follow me.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
                    {PROFILE.socials
                      .filter((s) => s.label !== "Email")
                      .map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-doto text-xs tracking-[0.14em] uppercase text-[#FFFFFF] transition-colors duration-200 hover:text-[#E61E32]"
                        >
                          {social.label.toUpperCase()} ↗
                        </a>
                      ))}
                  </div>
                </div>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-doto text-xs tracking-[0.1em] text-[#FFFFFF]/85 underline decoration-[#B3B3B3]/50 underline-offset-4 transition-colors duration-200 hover:text-[#FFFFFF] hover:decoration-[#E61E32]"
                >
                  {PROFILE.email}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
