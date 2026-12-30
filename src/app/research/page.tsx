import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ResearchPageContent } from "@/components/research/ResearchPageContent";
import {
  PROFESSIONAL_MEMBERSHIPS,
  RESEARCH_STUDIES,
} from "@/data/research";
import { CONFERENCES_AND_WORKSHOPS } from "@/data/conferences";
import { CERTIFICATIONS } from "@/data/certifications";

export const metadata: Metadata = {
  title: "Research & Credentials | Sohan Tamang",
  description:
    "Ongoing clinical AI systematic review, European Academy of Neurology (EAN) student membership, medical workshops, and 12 verified certifications.",
  alternates: {
    canonical: "/research",
  },
  openGraph: {
    title: "Research & Credentials | Sohan Tamang",
    description:
      "Ongoing clinical AI research, EAN student membership, Perizia 2025 workshops, and verified certifications.",
    url: "https://www.sohantamang.com/research",
    images: [{ url: "/images/og-card.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Research & Credentials | Sohan Tamang",
    description:
      "Ongoing clinical AI research, EAN student membership, medical conferences, and verified coursework.",
    images: ["/images/og-card.png"],
  },
};

export default function ResearchPage() {
  return (
    <SiteShell>
      <ResearchPageContent
        studies={RESEARCH_STUDIES}
        memberships={PROFESSIONAL_MEMBERSHIPS}
        conferences={CONFERENCES_AND_WORKSHOPS}
        certifications={CERTIFICATIONS}
      />
    </SiteShell>
  );
}
