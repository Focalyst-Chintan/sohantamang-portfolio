import { SiteShell } from "@/components/layout/SiteShell";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutStorySection } from "@/components/home/AboutStorySection";
import { VenturesArcShowcase } from "@/components/home/VenturesArcShowcase";
import { DarkEditorialBand } from "@/components/home/DarkEditorialBand";
import { FeaturedBookSection } from "@/components/home/FeaturedBookSection";
import { PROFILE } from "@/data/profile";
import { VENTURES } from "@/data/ventures";
import {
  RESEARCH_STUDIES,
  PROFESSIONAL_MEMBERSHIPS,
  CONFERENCES_AND_WORKSHOPS,
} from "@/data/research";
import { HACKATHONS_AND_RECOGNITION } from "@/data/hackathons";
import { FLAGSHIP_BOOK } from "@/data/books";

export default function HomePage() {
  const featuredVentures = VENTURES.filter((v) => v.featuredOnHome);
  const activeStudy = RESEARCH_STUDIES[0];
  const eanMembership = PROFESSIONAL_MEMBERSHIPS[0];
  const perizia = CONFERENCES_AND_WORKSHOPS[0];
  const maldaSchool = PROFILE.education[1];

  return (
    <SiteShell>
      <HeroSection />
      <AboutStorySection />
      <VenturesArcShowcase ventures={featuredVentures} />
      <DarkEditorialBand
        activeStudy={activeStudy}
        eanMembership={eanMembership}
        hackathons={HACKATHONS_AND_RECOGNITION}
        perizia={perizia}
        maldaSchool={maldaSchool}
      />
      <FeaturedBookSection book={FLAGSHIP_BOOK} />
    </SiteShell>
  );
}
