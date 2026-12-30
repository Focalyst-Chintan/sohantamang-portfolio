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
