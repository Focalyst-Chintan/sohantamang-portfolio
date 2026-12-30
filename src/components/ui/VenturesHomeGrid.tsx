"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Venture } from "@/data/ventures";
import { KnowMoreButton } from "@/components/ui/KnowMoreButton";

export function VenturesHomeGrid({ ventures }: { ventures: Venture[] }) {
  const [selected, setSelected] = useState<Venture | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ventures.map((venture) => (
          <button
            key={venture.id}
            type="button"
            onClick={() => setSelected(venture)}
            className="group flex flex-col justify-between rounded-2xl border border-[#B3B3B3] bg-[#FFFFFF] p-6 text-left transition-colors duration-200 hover:border-[#000000] hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-14 items-center">
                {venture.logo && (
                  <Image
                    src={venture.logo}
                    alt={`${venture.name} logo`}
                    width={150}
                    height={44}
                    className="h-11 w-auto max-w-[150px] object-contain grayscale contrast-125"
                  />
                )}
              </div>
              <span className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/55 group-hover:text-[#000000]">
                Details ↗
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-doto text-base font-bold tracking-[0.06em] uppercase text-[#000000]">
                {venture.name}
              </h3>
              <p className="mt-1 text-sm text-[#000000]/75">{venture.role}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Crisp Monochrome Modal / Drawer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="venture-drawer-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#000000]/50 p-0 sm:items-center sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl border border-[#B3B3B3] bg-[#FFFFFF] p-6 sm:p-8 shadow-lg transition-transform duration-200 ease-out"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#B3B3B3]/60 pb-4">
              <div className="flex items-center gap-4">
                {selected.logo && (
                  <Image
                    src={selected.logo}
                    alt={`${selected.name} logo`}
                    width={120}
                    height={40}
                    className="h-10 w-auto max-w-[120px] object-contain grayscale contrast-125"
                  />
                )}
                <div>
                  <h3
                    id="venture-drawer-title"
                    className="font-doto text-lg font-bold tracking-[0.08em] uppercase text-[#000000]"
                  >
                    {selected.name}
                  </h3>
                  <p className="text-sm text-[#000000]/75">
                    {selected.role}
                    {selected.period ? ` · ${selected.period}` : ""}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close venture details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B3B3B3] font-doto text-sm text-[#000000] hover:border-[#000000] hover:bg-[#F7F7F7] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="mt-5 text-[17px] leading-[1.65] text-[#000000]/90">
              {selected.description}
            </p>

            {selected.stack && selected.stack.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {selected.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#B3B3B3] bg-[#F7F7F7] px-3 py-1 font-doto text-[11px] tracking-[0.08em] uppercase text-[#000000]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}

            {selected.socials && selected.socials.length > 0 && (
              <div className="mt-5 border-t border-[#B3B3B3]/50 pt-4">
                <p className="font-doto text-[11px] tracking-[0.12em] uppercase text-[#000000]/60">
                  Official Channels
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                  {selected.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#B3B3B3] underline-offset-4 hover:decoration-[#000000]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {selected.primaryUrl && (
                <KnowMoreButton
                  href={selected.primaryUrl}
                  external
                  ariaLabel={`Know more about ${selected.name}`}
                />
              )}
              {selected.secondaryLink && (
                <a
                  href={selected.secondaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#000000] px-5 py-2.5 font-doto text-xs tracking-wider uppercase text-[#000000] hover:bg-[#F7F7F7] transition-colors duration-200"
                >
                  {selected.secondaryLink.label} ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
