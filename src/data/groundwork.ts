export interface GroundworkPhoto {
  src: string;
  caption: string;
}

export interface GroundworkEntry {
  id: string;
  date: string;
  title: string;
  location: string;
  status: "UPCOMING" | "COMPLETED";
  summary: string;
  paragraphs: string[];
  photoFolder: string;
  photos: GroundworkPhoto[];
  emptyPhotoNote?: string;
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
    paragraphs: [
      "I am scheduled to take part in a local ground-level healthcare camp on National Youth Day, 12 January 2027.",
      "This entry will be updated with field notes and photographs once the camp wraps up.",
    ],
    photoFolder: "/images/groundwork/2027-national-youth-day/",
    photos: [],
    emptyPhotoNote: "Field photos will be added after 12 January 2027",
  },
  {
    id: "2025-lions-club",
    date: "14 February 2025",
    title: "Lions Club Blood Donation Camp",
    location: "West Bengal",
    status: "COMPLETED",
    summary:
      "Participated in the Lions Club blood donation camp and donated blood.",
    paragraphs: [
      "On 14 February 2025, I took part in a blood donation camp organized by the Lions Club and donated blood as a voluntary donor.",
      "Most hospital blood banks rely on steady voluntary drives to handle routine surgeries and sudden emergencies. Showing up for local camps is one of the simplest ways to contribute directly to patient care outside a classroom.",
    ],
    photoFolder: "/images/groundwork/2025-lions-club/",
    photos: [
      {
        src: "/images/groundwork/2025-lions-club/14feb.webp",
        caption:
          "Donating blood during the Lions Club camp on 14 February 2025.",
      },
    ],
  },
  {
    id: "2024-siliguri",
    date: "17 June 2024",
    title: "Siliguri Train Accident Relief",
    location: "Siliguri, West Bengal",
    status: "COMPLETED",
    summary:
      "Donated blood in Siliguri following the 17 June 2024 train accident to support emergency treatment for victims.",
    paragraphs: [
      "On 17 June 2024, a major train accident occurred near Siliguri, drawing emergency responders and a visit from Railway Minister Ashwini Vaishnaw to oversee relief efforts.",
      "I was in Siliguri at the time. As injured passengers were brought in for urgent medical care, local hospitals needed blood donors immediately. I went in and donated blood to help support the emergency treatment of the victims.",
    ],
    photoFolder: "/images/groundwork/2024-siliguri/",
    photos: [
      {
        src: "/images/groundwork/2024-siliguri/siliguri.webp",
        caption:
          "Donating blood in Siliguri for victims of the 17 June 2024 train accident.",
      },
      {
        src: "/images/groundwork/2024-siliguri/accident.webp",
        caption: "Site of the 17 June 2024 train accident near Siliguri.",
      },
    ],
  },
  {
    id: "2023-nss",
    date: "2023",
    title: "National Service Scheme (NSS) at Malda College",
    location: "Malda, West Bengal",
    status: "COMPLETED",
    summary:
      "Participated in NSS drives at Malda College and produced official media for the college YouTube channel and website.",
    paragraphs: [
      "In 2023, I volunteered with the National Service Scheme (NSS) at Malda College, taking part in campus and community programs including Independence Day, Raksha Bandhan, Teachers' Day celebrations, and a Swachh Bharat Abhiyan cleanliness drive.",
      "During the Raksha Bandhan program, I tied a rakhi to the Principal of Malda College. He noticed my genuine interest in filmmaking and content creation and asked me to cover campus events on camera.",
      "I took that initiative seriously and went on to create the video and media resources for Malda College's official YouTube channel and website. It was one of the first places where grassroots community work and storytelling came together for me.",
    ],
    photoFolder: "/images/groundwork/2023-nss/",
    photos: [
      {
        src: "/images/groundwork/2023-nss/nss-rakshabandhan.webp",
        caption:
          "Tying a rakhi to the Principal of Malda College during the 2023 NSS Raksha Bandhan program.",
      },
    ],
  },
];
