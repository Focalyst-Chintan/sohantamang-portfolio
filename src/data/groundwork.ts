export interface GroundworkEntry {
  id: string;
  date: string;
  title: string;
  location: string;
  status: "UPCOMING" | "COMPLETED";
  summary: string;
  details: string;
  photoFolder: string;
  /**
   * Drop camp/event images into public/images/groundwork/<id>/ and list their
   * public paths here (e.g. "/images/groundwork/2025-lions-club/01.jpg").
   */
  photos: string[];
}

export const GROUNDWORK_TIMELINE: GroundworkEntry[] = [
  {
    id: "2027-national-youth-day",
    date: "12 January 2027",
    title: "National Youth Day Healthcare Camp",
    location: "West Bengal",
    status: "UPCOMING",
    summary:
      "Upcoming community healthcare camp marking my first field camp of 2027.",
    details:
      "Scheduled participation in the National Youth Day local ground-level healthcare camp on 12 January 2027. Field notes and camp photographs will be logged here after completion.",
    photoFolder: "/images/groundwork/2027-national-youth-day/",
    photos: [],
  },
  {
    id: "2025-lions-club",
    date: "14 February 2025",
    title: "Lions Club Blood Donation Camp",
    location: "West Bengal",
    status: "COMPLETED",
    summary:
      "Participated in the Lions Club blood donation camp and donated blood.",
    details:
      "Took part in the Lions Club blood donation drive on 14 February 2025 and contributed as a voluntary blood donor to support local blood bank reserves.",
    photoFolder: "/images/groundwork/2025-lions-club/",
    photos: [],
  },
  {
    id: "2024-siliguri",
    date: "2024",
    title: "Siliguri Train Accident Relief",
    location: "Siliguri, West Bengal",
    status: "COMPLETED",
    summary:
      "Donated blood in Siliguri to support emergency treatment for train accident victims.",
    details:
      "Following the 2024 train accident near Siliguri, responded to the urgent need for donors and donated blood to assist in the emergency medical treatment of injured passengers.",
    photoFolder: "/images/groundwork/2024-siliguri/",
    photos: [],
  },
  {
    id: "2023-nss",
    date: "2023",
    title: "National Service Scheme (NSS) Volunteer",
    location: "Malda, West Bengal",
    status: "COMPLETED",
    summary:
      "Volunteered with the National Service Scheme on campus and local community drives.",
    details:
      "Served as an active NSS volunteer in 2023, taking part in grassroots community outreach, awareness campaigns, and local service drives.",
    photoFolder: "/images/groundwork/2023-nss/",
    photos: [],
  },
];
