"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/groundwork", label: "Groundwork" },
  { href: "/books", label: "Books" },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#000000]">
      {/* Minimal Monochrome Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#B3B3B3]/60 bg-[#FFFFFF]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-doto text-sm sm:text-base font-bold tracking-[0.14em] text-[#000000] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E61E32]"
          >
            {PROFILE.displayName}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 font-doto text-xs tracking-[0.12em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E61E32] ${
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
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <a
            href={`mailto:${PROFILE.email}`}
            className="md:hidden font-doto text-[11px] tracking-[0.1em] uppercase text-[#000000]/80 hover:text-[#000000] py-2"
          >
            Contact
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Monochrome Editorial Footer */}
      <footer className="border-t border-[#B3B3B3]/70 bg-[#FFFFFF] pb-28 pt-12 md:pb-14">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="font-doto text-sm font-bold tracking-[0.14em] uppercase">
                {PROFILE.displayName}
              </p>
              <p className="mt-1.5 text-base text-[#000000]/75">
                {PROFILE.subtitle}
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-3 inline-block text-sm underline decoration-[#B3B3B3] underline-offset-4 hover:decoration-[#000000] transition-colors duration-200"
              >
                {PROFILE.email}
              </a>
            </div>

            <div>
              <p className="font-doto text-[11px] tracking-[0.14em] uppercase text-[#000000]/60">
                Navigation
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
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
              <p className="font-doto text-[11px] tracking-[0.14em] uppercase text-[#000000]/60">
                Connect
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
                        className="hover:underline decoration-[#B3B3B3] underline-offset-4"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#B3B3B3]/50 pt-6 text-xs text-[#000000]/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Sohan Tamang</p>
            <p className="font-doto tracking-[0.12em] uppercase">
              Medical · Tech · Creative
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Pill Bottom Navigation Dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-[max(0.85rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-[calc(100vw-20px)] max-w-[390px] -translate-x-1/2 md:hidden"
      >
        <div className="flex items-center justify-between rounded-full bg-[#000000] p-1.5 shadow-sm">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full px-1.5 font-doto text-[10px] tracking-[0.04em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] ${
                  active
                    ? "bg-[#FFFFFF] text-[#000000] font-bold"
                    : "text-[#FFFFFF]/80 hover:text-[#FFFFFF]"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#E61E32]"
                  />
                )}
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
