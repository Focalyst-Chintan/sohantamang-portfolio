import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { BooksPageContent } from "@/components/books/BooksPageContent";
import {
  CHINTAN_RESOURCES_URL,
  FLAGSHIP_BOOK,
  PRODUCTIVITY_BOOKS,
  SIX_BOOK_BUNDLE,
} from "@/data/books";

export const metadata: Metadata = {
  title: "Books & Writing | Sohan Tamang",
  description:
    "I Am Not Done Yet (4.8/5 on Amazon) and six science-backed productivity eBooks by Sohan Tamang.",
  alternates: {
    canonical: "/books",
  },
  openGraph: {
    title: "Books & Writing | Sohan Tamang",
    description:
      "Published memoir I Am Not Done Yet and the 6-Book Productivity System by Sohan Tamang.",
    url: "https://www.sohantamang.com/books",
    images: [{ url: "/images/og-card.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Books & Writing | Sohan Tamang",
    description:
      "Published memoir I Am Not Done Yet and six short guides on focus, habits, and learning.",
    images: ["/images/og-card.png"],
  },
};

export default function BooksPage() {
  return (
    <SiteShell>
      <BooksPageContent
        flagshipBook={FLAGSHIP_BOOK}
        bundle={SIX_BOOK_BUNDLE}
        productivityBooks={PRODUCTIVITY_BOOKS}
        resourcesUrl={CHINTAN_RESOURCES_URL}
      />
    </SiteShell>
  );
}
