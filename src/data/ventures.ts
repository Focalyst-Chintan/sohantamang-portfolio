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
  secondaryLink?: {
    label: string;
    href: string;
  };
  socials?: VentureSocial[];
  status?: "ACTIVE" | "LAUNCHING 2027";
  featuredOnHome?: boolean;
}

export const VENTURES: Venture[] = [
  {
    id: "focalyst",
    name: "Focalyst",
    role: "Solo Founder & Product Builder",
    period: "May 2026 – Present",
    logo: "/images/logos/focalyst.png",
    description:
      "Cross-platform AI productivity platform integrating tasks, notes, habits, Pomodoro focus sessions, distraction blocking, voice notes, countdown goals, AI assistance, and productivity analytics. Independently owned the full product cycle from problem framing and design to development, testing, deployment, and iteration.",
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
      "Productivity and mindful living venture building physical productivity journals, science-backed eBooks, and practical systems to help ambitious people build extraordinary lives without burnout.",
    stack: ["Physical Journals", "eBooks", "Mindful Systems"],
    primaryUrl: "https://www.chintan.store/journals",
    secondaryLink: {
      label: "Resources Hub",
      href: "https://www.chintan.store/resources",
    },
    socials: [
      { label: "YouTube", href: "https://www.youtube.com/@ChintanGlobal" },
      { label: "Instagram", href: "https://www.instagram.com/chintan.shop" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/chintanshop" },
      { label: "X", href: "https://x.com/ChintanShop" },
      {
        label: "Facebook",
        href: "https://www.facebook.com/profile.php?id=61576895600305",
      },
    ],
    status: "ACTIVE",
    featuredOnHome: true,
  },
  {
    id: "mindit",
    name: "MindIt",
    role: "Founder / Creator",
    logo: "/images/logos/mindit.png",
    description:
      "Mental health initiative focused on open conversations, awareness, and practical well-being support.",
    stack: ["Mental Health", "Awareness", "Well-Being"],
    primaryUrl: "https://ssrkgby2015.wixstudio.com/mindit",
    status: "ACTIVE",
    featuredOnHome: true,
  },
  {
    id: "pitch-please",
    name: "Pitch Please",
    role: "Builder",
    period: "31 July 2026 — Google AI Day for Startups India, IIM Calcutta",
    logo: "/images/logos/pitch-please.png",
    description:
      "AI-powered pitch simulator built in approximately two hours to help early-stage founders evaluate their startup ideas and prepare for tough VC and investor questions. Recognized among five participants invited on stage to showcase the MVP.",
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
      "Specialized short-form media channel breaking down MedTech breakthroughs, AI in healthcare, medical robotics, and global health-tech headlines for doctors, medical students, researchers, and healthcare builders.",
    primaryUrl: "https://linkedin.com/in/storiesbysohan",
    status: "LAUNCHING 2027",
    featuredOnHome: false,
  },
];
