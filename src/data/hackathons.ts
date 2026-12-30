export interface MediaSlot {
  label: string;
  href?: string;
}

export interface HackathonMilestone {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  summary: string;
  details: string;
  projectLink?: {
    label: string;
    href: string;
  };
  mediaSlots?: MediaSlot[];
  featuredOnHome?: boolean;
}

export const HACKATHONS_AND_RECOGNITION: HackathonMilestone[] = [
  {
    id: "ef-fall-26",
    title: "Entrepreneur First (EF) — Fall '26, Bengaluru",
    subtitle: "Final Selection Event",
    date: "2026",
    summary:
      "Cleared the first two interview stages and advanced to the final selection hackathon in Bengaluru.",
    details:
      "Worked on a MedTech startup concept — a doctor-patient CRM improving discoverability and patient acquisition with WhatsApp-based booking, rescheduling, and prescription workflows. Conducted founder outreach across Indian health-tech startups and also developed a concept for securing V2X communication in autonomous vehicles.",
    mediaSlots: [
      { label: "Reel 1" },
      { label: "Reel 2" },
      { label: "Reel 3" },
    ],
    featuredOnHome: true,
  },
  {
    id: "google-ai-day-2026",
    title: "Google AI Day for Startups India 2026 — IIM Calcutta",
    subtitle: "Top 5 Stage Showcase",
    date: "31 July 2026",
    summary:
      "Built Pitch Please in roughly two hours and was invited on stage among five recognized participants.",
    details:
      "Built Pitch Please, an AI pitch simulator for founders, in roughly two hours using rapid AI-assisted prototyping. Selected among five participants recognized during the event and invited on stage to present the live MVP.",
    projectLink: {
      label: "Know More",
      href: "https://pitch-perfect-app-theta.vercel.app",
    },
    mediaSlots: [{ label: "Event Video" }],
    featuredOnHome: true,
  },
  {
    id: "internspot-2026",
    title: "InternSpot Technologies Pvt. Ltd.",
    subtitle: "Full Stack Development & Genetic Engineering Intern",
    date: "2026",
    summary:
      "Completed an interdisciplinary internship with a formal Letter of Recommendation from the Head of Operations.",
    details:
      "Completed an interdisciplinary internship combining full-stack development and genetic engineering. Received a formal Letter of Recommendation from the Head of Operations recognizing analytical thinking, intellectual curiosity, collaboration, initiative, and consistent delivery of high-quality work.",
    featuredOnHome: true,
  },
  {
    id: "canva-community-labs-2026",
    title: "Kolkata Canva Community Labs 2026",
    subtitle: "1st Place — Reel-Making Competition",
    date: "2026",
    summary: "1st Place in the reel-making competition.",
    details:
      "Awarded 1st Place in the reel-making competition at Kolkata Canva Community Labs 2026.",
    mediaSlots: [{ label: "Event Video" }],
    featuredOnHome: true,
  },
  {
    id: "hp-dreams-unlocked-s1",
    title: "HP Dreams Unlocked — Season 1",
    subtitle: "Top 25 — Content Creation",
    date: "Season 1",
    summary: "Top 25 in the Content Creation category.",
    details:
      "Selected in the Top 25 nationally in the Content Creation category of HP Dreams Unlocked Season 1.",
    featuredOnHome: true,
  },
];
