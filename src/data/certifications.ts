export type CertificationCategory = "medical" | "tech" | "creative";

export interface Certification {
  id: string;
  category: CertificationCategory;
  title: string;
  issuer: string;
  date: string;
  credentialNote: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "google-ai-healthcare-2026",
    category: "medical",
    title: "The Google AI for Healthcare Professionals Certificate",
    issuer: "Google",
    date: "Dec 2026",
    credentialNote: "ID: GoogleHealth-EM-2026-0245 (Valid through Oct 2029)",
  },
  {
    id: "umich-aids-2026",
    category: "medical",
    title: "AIDS: Fear and Hope",
    issuer: "University of Michigan (Coursera)",
    date: "Dec 2026",
    credentialNote: "University Coursework",
  },
  {
    id: "google-cloud-innovator-2025",
    category: "tech",
    title: "Google Cloud Innovator",
    issuer: "Google",
    date: "Nov 2025",
    credentialNote: "Program Member",
  },
  {
    id: "genai-beyond-chatbot-2026",
    category: "tech",
    title: "Gen AI: Beyond the Chatbot",
    issuer: "Google",
    date: "Dec 2026",
    credentialNote: "Generative AI Track",
  },
  {
    id: "genai-foundational-2026",
    category: "tech",
    title: "Gen AI: Unlock Foundational Concepts",
    issuer: "Google",
    date: "Dec 2026",
    credentialNote: "Generative AI Track",
  },
  {
    id: "genai-navigate-2026",
    category: "tech",
    title: "Gen AI: Navigate the Landscape",
    issuer: "Google",
    date: "Dec 2026",
    credentialNote: "Generative AI Track",
  },
  {
    id: "genai-apps-2026",
    category: "tech",
    title: "Gen AI Apps: Transform Your Work",
    issuer: "Google",
    date: "Dec 2026",
    credentialNote: "Generative AI Track",
  },
  {
    id: "genai-agents-2026",
    category: "tech",
    title: "Gen AI Agents: Transform Your Organization",
    issuer: "Google",
    date: "Dec 2026",
    credentialNote: "Generative AI Track",
  },
  {
    id: "hubspot-digital-marketing-2026",
    category: "creative",
    title: "Digital Marketing Certified",
    issuer: "HubSpot Academy",
    date: "Dec 2026",
    credentialNote: "ID: rn29t4v9",
  },
  {
    id: "hubspot-social-media-2026",
    category: "creative",
    title: "Social Media Certified",
    issuer: "HubSpot Academy",
    date: "Dec 2026",
    credentialNote: "ID: nq02bzwl",
  },
  {
    id: "tiktok-web-sales-2026",
    category: "creative",
    title: "Web Sales Achievement",
    issuer: "TikTok",
    date: "Dec 2026",
    credentialNote: "ID: 440931576",
  },
  {
    id: "tiktok-app-ads-2026",
    category: "creative",
    title: "Advanced App Promotion Ads Achievement",
    issuer: "TikTok",
    date: "Dec 2026",
    credentialNote: "ID: 440828971",
  },
];
