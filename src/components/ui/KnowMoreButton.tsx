import Link from "next/link";

interface KnowMoreButtonProps {
  href?: string;
  onClick?: () => void;
  external?: boolean;
  label?: string;
  className?: string;
  ariaLabel?: string;
}

function CrispArrowIcon() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E61E32] text-[#FFFFFF] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M7 17L17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </span>
  );
}

export function KnowMoreButton({
  href,
  onClick,
  external = false,
  label = "Know More",
  className = "",
  ariaLabel,
}: KnowMoreButtonProps) {
  const baseClasses =
    "group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full bg-[#000000] pl-5 pr-3 py-2 text-xs font-medium tracking-wider text-[#FFFFFF] uppercase font-doto transition-colors duration-200 ease-out hover:bg-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer";

  const combined = `${baseClasses} ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={combined}
        >
          <span>{label}</span>
          <CrispArrowIcon />
        </a>
      );
    }

    return (
      <Link href={href} aria-label={ariaLabel} className={combined}>
        <span>{label}</span>
        <CrispArrowIcon />
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={combined}
    >
      <span>{label}</span>
      <CrispArrowIcon />
    </button>
  );
}
