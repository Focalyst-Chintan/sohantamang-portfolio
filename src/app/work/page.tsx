import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { WorkPageContent } from "@/components/work/WorkPageContent";
import { VENTURES } from "@/data/ventures";
import { HACKATHONS_AND_RECOGNITION } from "@/data/hackathons";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Work | Sohan Tamang",
  description:
    "Products built, hackathons competed in, ventures, and education of Sohan Tamang.",
};

export default function WorkPage() {
  return (
    <SiteShell>
      <WorkPageContent
        ventures={VENTURES}
        hackathons={HACKATHONS_AND_RECOGNITION}
        education={PROFILE.education}
      />
    </SiteShell>
  );
}
