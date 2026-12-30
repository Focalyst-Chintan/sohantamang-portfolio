export interface VentureSocial {
  label: string;
  href: string;
}

export interface Venture {
  id: string;
  name: string;
  role: string;
  period?: string;
  logo?: string;
  description: string;
  stack?: string[];
  primaryUrl?: string;
  directLinks?: {
    label: string;
    href: string;
  }[];
  status?: "ACTIVE" | "LAUNCHING 2027";
  featuredOnHome?: boolean;
}

export const VENTURES: Venture[] = [
  {
    id: "focalyst",
    name: "Focalyst",
    role: "Solo Founder & Product Builder",
    period: "May 2026 to Present",
    logo: "/images/logos/focalyst.png",
    description:
      "A cross-platform AI productivity app combining tasks, notes, habits, Pomodoro sessions, distraction blocking, voice notes, countdown goals, and analytics. Built and shipped independently across mobile and web.",
    stack: [
      "React Native",
      "Supabase",
      "Gemini API",
      "Apple App Store",
      "Google Play",
    ],
    primaryUrl: "https://focalyst.online/app",
    status: "ACTIVE",
    featuredOnHome: true,
  },
  {
    id: "chintan",
    name: "Chintan",
    role: "Founder",
    logo: "/images/logos/chintan.png",
    description:
      "A publishing and study-systems brand producing physical productivity journals and six science-backed eBooks for daily planning and focus.",
    stack: ["Physical Journals", "eBooks", "Study Systems"],
    primaryUrl: "https://www.chintan.store/journals",
    directLinks: [
      { label: "Resources", href: "https://www.chintan.store/resources" },
      { label: "YouTube", href: "https://www.youtube.com/@ChintanGlobal" },
      { label: "Instagram", href: "https://www.instagram.com/chintan.shop" },
    ],
    status: "ACTIVE",
    featuredOnHome: true,
  },
  {
    id: "mindit",
    name: "MindIt",
    role: "Founder & Creator",
    logo: "/images/logos/mindit.png",
    description:
      "A mental health project created to encourage honest conversations, practical awareness, and accessible well-being support.",
    stack: ["Mental Health", "Awareness", "Well-Being"],
    primaryUrl: "https://ssrkgby2015.wixstudio.com/mindit",
    status: "ACTIVE",
    featuredOnHome: true,
  },
  {
    id: "pitch-please",
    name: "Pitch Please",
    role: "Builder",
    period: "31 July 2026, Google AI Day for Startups India, IIM Calcutta",
    logo: "/images/logos/pitch-please.png",
    description:
      "An AI pitch simulator built in two hours to help founders test startup ideas against investor questions. Selected among five participants to present the live MVP on stage.",
    stack: ["Rapid AI Prototyping", "Founder Pitch Simulation"],
    primaryUrl: "https://pitch-perfect-app-theta.vercel.app",
    status: "ACTIVE",
    featuredOnHome: true,
  },
  {
    id: "medical-techie",
    name: "Medical Techie",
    role: "Creator & Host",
    description:
      "Short-form media covering MedTech, AI in healthcare, medical robotics, and global health-tech news for doctors, medical students, and builders.",
    primaryUrl: "https://linkedin.com/in/storiesbysohan",
    status: "LAUNCHING 2027",
    featuredOnHome: false,
  },
];
