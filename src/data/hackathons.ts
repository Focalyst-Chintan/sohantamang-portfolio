export interface VideoLink {
  label: string;
  /**
   * Full Instagram Reel or video URL starting with "https://".
   * Empty URLs render a clean "Links Pending" note and never output a broken anchor.
   */
  url: string;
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
  videos?: VideoLink[];
  featuredOnHome?: boolean;
}

export const HACKATHONS_AND_RECOGNITION: HackathonMilestone[] = [
  {
    id: "ef-fall-26",
    title: "Entrepreneur First (EF), Fall '26, Bengaluru",
    subtitle: "Final Selection Event",
    date: "2026",
    summary:
      "Cleared the first two interview stages and advanced to the final selection hackathon in Bengaluru.",
    details:
      "Cleared the first two interview stages and advanced to the final selection hackathon in Bengaluru. Worked on a MedTech startup concept: a doctor-patient CRM improving patient acquisition with WhatsApp-based booking, rescheduling, and prescription workflows. Conducted direct outreach with Indian health-tech founders and also explored a concept for securing V2X communication in autonomous vehicles.",
    videos: [
      {
        label: "Episode 1",
        url: "https://www.instagram.com/reel/DbtCvNiui_L/",
      },
      {
        label: "Episode 2",
        url: "https://www.instagram.com/reel/DcA1-NJOe3C/",
      },
      {
        label: "Episode 3",
        url: "https://www.instagram.com/reel/DcDvV4dO9jx/",
      },
    ],
    featuredOnHome: true,
  },
  {
    id: "google-ai-day-2026",
    title: "Google AI Day for Startups India 2026, IIM Calcutta",
    subtitle: "Top 5 Stage Demo",
    date: "31 July 2026",
    summary:
      "Built Pitch Please in roughly two hours and was invited on stage among five recognized participants.",
    details:
      "Built Pitch Please in roughly two hours using rapid AI-assisted prototyping. Selected among five participants invited on stage to present the live MVP.",
    projectLink: {
      label: "Know More",
      href: "https://pitch-perfect-app-theta.vercel.app",
    },
    videos: [
      {
        label: "Watch Reel",
        url: "https://www.instagram.com/reel/DbizOihuXC6/",
      },
    ],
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
      "Completed an interdisciplinary internship combining full-stack development and genetic engineering. Received a formal Letter of Recommendation from the Head of Operations recognizing analytical thinking, collaboration, initiative, and consistent delivery.",
    featuredOnHome: true,
  },
  {
    id: "canva-community-labs-2026",
    title: "Kolkata Canva Community Labs 2026",
    subtitle: "1st Place, Reel-Making Competition",
    date: "2026",
    summary: "1st Place in the reel-making competition.",
    details:
      "1st Place in the reel-making competition at Kolkata Canva Community Labs 2026.",
    videos: [
      {
        label: "Watch Reel",
        url: "https://www.instagram.com/reel/DZIAe6bObEB/",
      },
    ],
    featuredOnHome: true,
  },
  {
    id: "hp-dreams-unlocked-s1",
    title: "HP Dreams Unlocked, Season 1",
    subtitle: "Top 25, Content Creation",
    date: "Season 1",
    summary: "Selected among the Top 25 in the Content Creation category.",
    details:
      "Selected among the Top 25 in the Content Creation category of HP Dreams Unlocked, Season 1.",
    featuredOnHome: true,
  },
];
