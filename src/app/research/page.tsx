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
  title: "Research | Sohan Tamang",
  description:
    "Ongoing clinical AI research, European Academy of Neurology membership, medical conferences, and verified certifications.",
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
