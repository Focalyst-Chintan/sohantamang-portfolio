import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { BookPromoView } from "@/components/books/BookPromoView";
import { FLAGSHIP_BOOK } from "@/data/books";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "I Am Not Done Yet | A Memoir by Sohan Tamang",
  description:
    "Even when love ends, life doesn't. A memoir by Sohan Tamang about modern love, heartbreak, and rebuilding your life after it falls apart. Rated 4.8 out of 5 on Amazon.",
  alternates: {
    canonical: "/iamnotdoneyet",
  },
  openGraph: {
    type: "book",
    url: "https://www.sohantamang.com/iamnotdoneyet",
    siteName: "Sohan Tamang",
    title: "I Am Not Done Yet | A Memoir by Sohan Tamang",
    description:
      "Even when love ends, life doesn't. Rated 4.8 / 5 on Amazon. Read Chapter One free or get the paperback and eBook.",
    images: [
      {
        url: "/images/books/i-am-not-done-yet.png",
        width: 640,
        height: 905,
        alt: "I Am Not Done Yet book cover by Sohan Tamang",
      },
      {
        url: "/images/og-card.png",
        width: 1200,
        height: 630,
        alt: "Sohan Tamang | The Medical Techie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "I Am Not Done Yet | A Memoir by Sohan Tamang",
    description:
      "Even when love ends, life doesn't. Rated 4.8 / 5 on Amazon. Read Chapter One free or grab your copy today.",
    images: ["/images/books/i-am-not-done-yet.png"],
  },
};

export default function IAmNotDoneYetPage() {
  return (
    <SiteShell>
      <BookPromoView
        book={FLAGSHIP_BOOK}
        portrait={PROFILE.portrait}
        socials={PROFILE.socials}
      />
    </SiteShell>
  );
}
