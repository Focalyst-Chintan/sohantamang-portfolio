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
  index: string;
  title: string;
  body: string;
  emphasisTitle?: string;
}

export const PROFILE = {
  name: "Sohan Tamang",
  displayName: "SOHAN TAMANG",
  subtitle: "The Medical Techie",
  portrait: "/images/portrait.png",
  email: "contact.sohantamang@gmail.com",
  domain: "https://sohantamang.com",
  locationTag: "KOLKATA · IN",
  institutionTag: "IPGME&R",
  roleTag: "AUTHOR · BUILDER",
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
      index: "01",
      title: "Roots Between Two Worlds",
      body: "My story begins with my grandfather, who left Nepal at twelve to build a life in Malda, West Bengal. My father grew up there as a school teacher and yoga trainer, and married my Bengali mother—giving me a childhood shaped by two cultures. Growing up in Malda between books, sketching, photography, and early documentaries on social issues and geopolitics taught me to observe closely, even while topping my district and ranking 7th in West Bengal in my Class X boards.",
    },
    {
      index: "02",
      title: "Storyteller & Product Builder",
      body: "Academic pressure in Siliguri briefly paused my filmmaking, but I came back with a sharper lens: turning lived lessons into things people can actually hold and use. I published my memoir I Am Not Done Yet, wrote six productivity books, founded Chintan, and built Focalyst from scratch across mobile and web—taking rapid prototypes from the stage at Google AI Day for Startups at IIM Calcutta to the Entrepreneur First final selection hackathon in Bengaluru.",
      emphasisTitle: "I Am Not Done Yet",
    },
    {
      index: "03",
      title: "Where Medicine Meets AI",
      body: "Today, I am a content creator, author, storyteller, and tech enthusiast who happens to be pursuing MBBS at IPGME&R, Kolkata—drawn deeply toward research in AI, medicine, and healthcare systems. From co-authoring a systematic review comparing large language models with medical students to joining the European Academy of Neurology as a Student Member, I am documenting the intersection of clinical reality and modern technology as The Medical Techie.",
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
