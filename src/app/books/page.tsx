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
  title: "Books | Sohan Tamang",
  description:
    "I Am Not Done Yet memoir and the 6-Book Productivity System by Sohan Tamang.",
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
