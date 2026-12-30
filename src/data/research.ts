export {
  CONFERENCES_AND_WORKSHOPS,
  type ConferenceEntry,
} from "./conferences";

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

/**
 * Append future studies here (5 to 6+ upcoming studies supported out of the box).
 * Set status to 'In Progress', 'Under Review', or 'Published' and optionally
 * provide a doiUrl once published.
 */
export const RESEARCH_STUDIES: ResearchStudy[] = [
  {
    id: "silicon-vs-stethoscope",
    title:
      "Silicon versus Stethoscope in Medical Examinations: Comparing Large Language Models and Students: A Systematic Review",
    role: "2nd Author",
    status: "In Progress",
    domain: "AI in Medical Education & Clinical Reasoning",
    note: "Manuscript and analysis currently in progress. Unpublished.",
  },
];

export const PROFESSIONAL_MEMBERSHIPS: ProfessionalMembership[] = [
  {
    id: "ean-2027",
    organization: "European Academy of Neurology",
    shortName: "EAN",
    title: "Student Membership",
    validity: "January 2027 to December 2027",
    reference: "MC-82835",
    signatories:
      "Prof. Kailash P. Bhatia (President) and Prof. Jana Midelfart-Hoff (Secretary General)",
  },
];
