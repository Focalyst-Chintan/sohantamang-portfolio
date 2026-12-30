export interface ConferenceEntry {
  id: string;
  title: string;
  year: string;
  role: string;
  details: string;
}

/**
 * Append future 2027+ medical conferences, workshops, and poster/oral
 * presentations here. New entries render automatically on /research.
 */
export const CONFERENCES_AND_WORKSHOPS: ConferenceEntry[] = [
  {
    id: "perizia-2025",
    title: "Perizia 2025",
    year: "2025",
    role: "Attendee & Workshop Participant",
    details:
      "Attended Perizia 2025 and took part in multiple hands-on medical workshops.",
  },
];
