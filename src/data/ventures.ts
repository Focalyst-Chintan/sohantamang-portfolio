export interface VentureDirectLink {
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
  directLinks?: VentureDirectLink[];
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
      "Cross-platform AI productivity app combining tasks, notes, habits, Pomodoro focus sessions, distraction blocking, voice notes, countdown goals, AI assistance, and analytics. Built with React Native, Supabase, and Gemini API; live on Apple App Store and Google Play.",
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
      "Publishing and study-systems venture producing physical productivity journals, six science-backed eBooks, and practical systems for daily focus without burnout.",
    stack: ["Physical Journals", "eBooks", "Study Systems"],
    primaryUrl: "https://www.chintan.store/journals",
    directLinks: [
      { label: "Resources", href: "https://www.chintan.store/resources" },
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
    role: "Founder & Creator",
    logo: "/images/logos/mindit.png",
    description:
      "Mental health initiative built for open conversations, awareness, and practical well-being support.",
    stack: ["Mental Health", "Awareness", "Well-Being"],
    primaryUrl: "https://ssrkgby2015.wixstudio.com/mindit",
    status: "ACTIVE",
    featuredOnHome: true,
  },
  {
    id: "pitch-please",
    name: "Pitch Please",
    role: "Builder",
    period: "Google AI Day for Startups India 2026, IIM Calcutta, 31 July 2026",
    logo: "/images/logos/pitch-please.png",
    description:
      "AI pitch simulator built in roughly two hours to help founders test startup ideas against tough VC and investor questions. Selected among five participants invited on stage to demo the live MVP.",
    stack: ["Rapid AI Prototyping", "Founder Pitch Simulation"],
    primaryUrl: "https://pitch-perfect-app-theta.vercel.app",
    status: "ACTIVE",
    featuredOnHome: true,
  },
  {
    id: "medical-techie",
    name: "Medical Techie",
    role: "Creator & Host",
    logo: "/images/logos/medical-techie.png",
    description:
      "Upcoming specialized short-form media channel covering MedTech breakthroughs, AI in healthcare, medical robotics, and global health-tech headlines for doctors, medical students, researchers, and builders. Active today on LinkedIn.",
    stack: ["MedTech", "Clinical AI", "Short-Form Media"],
    primaryUrl: "https://linkedin.com/in/storiesbysohan",
    status: "LAUNCHING 2027",
    featuredOnHome: false,
  },
];
