import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { GroundworkTimeline } from "@/components/groundwork/GroundworkTimeline";
import { GROUNDWORK_TIMELINE } from "@/data/groundwork";

export const metadata: Metadata = {
  title: "Groundwork | Sohan Tamang",
  description:
    "A running record of blood donations, community health camps, and fieldwork outside the classroom.",
};

export default function GroundworkPage() {
  return (
    <SiteShell>
      <GroundworkTimeline entries={GROUNDWORK_TIMELINE} />
    </SiteShell>
  );
}
