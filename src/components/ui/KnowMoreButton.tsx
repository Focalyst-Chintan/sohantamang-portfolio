import Link from "next/link";

interface KnowMoreButtonProps {
  href?: string;
  onClick?: () => void;
  external?: boolean;
  label?: string;
  className?: string;
  ariaLabel?: string;
}

function DotMatrixArrow() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E61E32] transition-transform duration-200 ease-out group-hover:translate-x-0.5"
    >
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="1" y="4.25" width="1.5" height="1.5" fill="#FFFFFF" />
        <rect x="3.5" y="4.25" width="1.5" height="1.5" fill="#FFFFFF" />
        <rect x="6" y="4.25" width="1.5" height="1.5" fill="#FFFFFF" />
        <rect x="4.5" y="2" width="1.5" height="1.5" fill="#FFFFFF" />
        <rect x="4.5" y="6.5" width="1.5" height="1.5" fill="#FFFFFF" />
        <rect x="7.5" y="4.25" width="1.5" height="1.5" fill="#FFFFFF" />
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
    "group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full bg-[#000000] px-5 py-2.5 text-xs font-medium tracking-wider text-[#FFFFFF] uppercase font-doto transition-colors duration-200 ease-out hover:bg-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E61E32] cursor-pointer";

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
          <DotMatrixArrow />
        </a>
      );
    }

    return (
      <Link href={href} aria-label={ariaLabel} className={combined}>
        <span>{label}</span>
        <DotMatrixArrow />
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
      <DotMatrixArrow />
    </button>
  );
}
