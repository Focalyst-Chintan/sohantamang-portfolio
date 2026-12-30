export interface ResearchStudy {
  id: string;
  title: string;
  role: string;
  status: "In Progress" | "Under Review" | "Published";
  domain: string;
  note: string;
  doiUrl?: string;
}

export interface ProfessionalMembership {
  id: string;
  organization: string;
  shortName: string;
  title: string;
  validity: string;
  reference: string;
  signatories: string;
}

export interface ConferenceEntry {
  id: string;
  title: string;
  year: string;
  role: string;
  details: string;
}

export const RESEARCH_STUDIES: ResearchStudy[] = [
  {
    id: "silicon-vs-stethoscope",
    title:
      "Silicon versus Stethoscope in Medical Examinations: Comparing Large Language Models and Students: A Systematic Review",
    role: "2nd Author",
    status: "In Progress",
    domain: "AI in Medical Education & Clinical Reasoning",
    note: "Manuscript and analysis currently underway; unpublished.",
  },
];

export const PROFESSIONAL_MEMBERSHIPS: ProfessionalMembership[] = [
  {
    id: "ean-2027",
    organization: "European Academy of Neurology",
    shortName: "EAN",
    title: "Student Membership",
    validity: "January 2027 – December 2027",
    reference: "MC-82835",
    signatories:
      "Prof. Kailash P. Bhatia (President) & Prof. Jana Midelfart-Hoff (Secretary General)",
  },
];

export const CONFERENCES_AND_WORKSHOPS: ConferenceEntry[] = [
  {
    id: "perizia-2025",
    title: "Perizia 2025",
    year: "2025",
    role: "Attendee & Workshop Participant",
    details:
      "Attended Perizia 2025 and participated in multiple hands-on medical workshops.",
  },
];
