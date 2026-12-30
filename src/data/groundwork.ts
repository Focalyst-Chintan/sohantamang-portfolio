export interface GroundworkEntry {
  id: string;
  date: string;
  title: string;
  location: string;
  status: "UPCOMING" | "COMPLETED";
  summary: string;
  details: string;
  photoFolder: string;
  photos: string[];
}

export const GROUNDWORK_TIMELINE: GroundworkEntry[] = [
  {
    id: "2027-national-youth-day",
    date: "12 January 2027",
    title: "National Youth Day Healthcare Camp",
    location: "West Bengal",
    status: "UPCOMING",
    summary: "Upcoming first 2027 community healthcare camp.",
    details:
      "Scheduled community healthcare camp on National Youth Day in West Bengal. Field notes and camp photographs will be archived here following the camp.",
    photoFolder: "/images/groundwork/2027-national-youth-day/",
    photos: [],
  },
  {
    id: "2025-lions-club",
    date: "14 February 2025",
    title: "Lions Club Blood Donation Camp",
    location: "West Bengal",
    status: "COMPLETED",
    summary: "Participated in the Lions Club Blood Donation Camp and donated blood.",
    details:
      "Participated in the Lions Club Blood Donation Camp on 14 February 2025 and contributed through voluntary blood donation to support local clinical blood bank reserves.",
    photoFolder: "/images/groundwork/2025-lions-club/",
    photos: [],
  },
  {
    id: "2024-siliguri",
    date: "2024",
    title: "Siliguri Train Accident Relief — Emergency Blood Donation",
    location: "Siliguri, West Bengal",
    status: "COMPLETED",
    summary:
      "Donated blood in Siliguri to support emergency treatment of victims of the 2024 train accident.",
    details:
      "Responded to the urgent medical call in Siliguri during the 2024 train accident relief effort by donating blood to support emergency trauma and surgical care for injured passengers.",
    photoFolder: "/images/groundwork/2024-siliguri/",
    photos: [],
  },
  {
    id: "2023-nss",
    date: "2023",
    title: "National Service Scheme (NSS) Volunteer",
    location: "West Bengal",
    status: "COMPLETED",
    summary:
      "Served as a National Service Scheme (NSS) volunteer supporting campus and community outreach initiatives.",
    details:
      "Served as an active National Service Scheme (NSS) volunteer in 2023, participating in campus and community outreach initiatives.",
    photoFolder: "/images/groundwork/2023-nss/",
    photos: [],
  },
];
