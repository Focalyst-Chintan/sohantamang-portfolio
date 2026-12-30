export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface EducationEntry {
  institution: string;
  detail: string;
  highlights?: string[];
}

export interface StoryChapter {
  id: string;
  title: string;
  body: string;
}

export const PROFILE = {
  name: "Sohan Tamang",
  displayName: "SOHAN TAMANG",
  subtitle: "The Medical Techie",
  portrait: "/images/portrait.png",
  email: "contact.sohantamang@gmail.com",
  domain: "https://sohantamang.com",
  socials: [
    {
      label: "Email",
      href: "mailto:contact.sohantamang@gmail.com",
      handle: "contact.sohantamang@gmail.com",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/storiesbysohan",
      handle: "linkedin.com/in/storiesbysohan",
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@storiesbysohaan",
      handle: "youtube.com/@storiesbysohaan",
    },
    {
      label: "Instagram",
      href: "https://instagram.com/storiesbysohan",
      handle: "instagram.com/storiesbysohan",
    },
  ] satisfies SocialLink[],
  story: [
    {
      id: "roots-between-two-worlds",
      title: "Roots Between Two Worlds",
      body: "My grandfather left Nepal at twelve and settled in Malda, West Bengal. My father grew up there as a school teacher and yoga trainer and married my Bengali mother, so I grew up between two cultures. Most of my childhood went into reading, sketching, photography, and making short documentaries on social issues and geopolitics. At school, I ranked 1st in Malda district and 7th in West Bengal in my Class X boards.",
    },
    {
      id: "storyteller-product-builder",
      title: "Storyteller & Product Builder",
      body: "Academic pressure in Siliguri forced me to pause filmmaking for a while. When I came back to creating, I wanted my work to live outside just videos. I wrote and published my memoir I Am Not Done Yet, followed by six productivity books. I started Chintan for journals and study systems, and built Focalyst from scratch across mobile and web. Along the way, I built Pitch Please in two hours on stage at Google AI Day for Startups at IIM Calcutta and made it to the Entrepreneur First final selection hackathon in Bengaluru.",
    },
    {
      id: "medicine-and-ai",
      title: "Medicine & AI",
      body: "Right now I create content, write books, and build software while pursuing MBBS at IPGME&R in Kolkata. My main research interest is how AI actually works inside medicine and healthcare. I am the second author on an ongoing systematic review comparing large language models with medical students in exams, and a Student Member of the European Academy of Neurology. Under The Medical Techie, I document what happens where clinical medicine meets technology.",
    },
  ] satisfies StoryChapter[],
  education: [
    {
      institution:
        "Institute of Post Graduate Medical Education & Research (IPGME&R), Kolkata",
      detail: "Pursuing MBBS",
    },
    {
      institution: "Malda Zilla School",
      detail: "Higher Secondary & Secondary Education",
      highlights: [
        "WBCHSE Class XII (2022): 91%",
        "WBBSE Class X (2020): 1st in Malda district, 7th in West Bengal",
      ],
    },
  ] satisfies EducationEntry[],
} as const;
