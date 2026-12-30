import { FLAGSHIP_BOOK, PRODUCTIVITY_BOOKS } from "@/data/books";
import { CERTIFICATIONS } from "@/data/certifications";
import { PROFILE } from "@/data/profile";
import {
  PROFESSIONAL_MEMBERSHIPS,
  RESEARCH_STUDIES,
} from "@/data/research";
import { VENTURES } from "@/data/ventures";

const SITE_URL = "https://www.sohantamang.com";
const PERSON_ID = `${SITE_URL}/#person`;

export function JsonLd() {
  const focalyst = VENTURES.find((v) => v.id === "focalyst");
  const pitchPlease = VENTURES.find((v) => v.id === "pitch-please");
  const ean = PROFESSIONAL_MEMBERSHIPS[0];
  const googleHealthCert = CERTIFICATIONS.find(
    (c) => c.id === "google-ai-healthcare-2026"
  );

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PROFILE.name,
        alternateName: PROFILE.subtitle,
        description:
          "Content creator, author, storyteller, and tech enthusiast pursuing MBBS at IPGME&R, Kolkata, with a research focus on AI in medicine and healthcare. Founder of Focalyst and Chintan.",
        url: SITE_URL,
        image: `${SITE_URL}${PROFILE.portrait}`,
        email: `mailto:${PROFILE.email}`,
        affiliation: {
          "@type": "EducationalOrganization",
          name: "Institute of Post Graduate Medical Education & Research (IPGME&R), Kolkata",
        },
        memberOf: {
          "@type": "Organization",
          name: `${ean.organization} (${ean.shortName})`,
          description: `Student Member (${ean.validity}, Ref: ${ean.reference})`,
        },
        knowsAbout: [
          "Artificial Intelligence in Healthcare",
          "Medical Technology",
          "Product Development",
          "Clinical Research",
          "Productivity Systems",
          "Content Creation",
        ],
        sameAs: [
          "https://linkedin.com/in/storiesbysohan",
          "https://youtube.com/@storiesbysohaan",
          "https://instagram.com/storiesbysohan",
          "https://focalyst.online/app",
          "https://www.chintan.store/journals",
          FLAGSHIP_BOOK.links.amazonIndia,
        ],
      },
      ...(focalyst?.primaryUrl
        ? [
            {
              "@type": "SoftwareApplication",
              "@id": `${focalyst.primaryUrl}#software`,
              name: focalyst.name,
              description: focalyst.description,
              applicationCategory: "ProductivityApplication",
              operatingSystem: "Web, iOS, Android",
              url: focalyst.primaryUrl,
              author: { "@id": PERSON_ID },
            },
          ]
        : []),
      ...(pitchPlease?.primaryUrl
        ? [
            {
              "@type": "SoftwareApplication",
              "@id": `${pitchPlease.primaryUrl}/#software`,
              name: pitchPlease.name,
              description: pitchPlease.description,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              url: pitchPlease.primaryUrl,
              author: { "@id": PERSON_ID },
            },
          ]
        : []),
      {
        "@type": "Book",
        "@id": `${SITE_URL}${FLAGSHIP_BOOK.promoPath}#book`,
        name: FLAGSHIP_BOOK.title,
        alternateName: FLAGSHIP_BOOK.subtitle,
        description: FLAGSHIP_BOOK.description,
        genre: FLAGSHIP_BOOK.genres,
        image: `${SITE_URL}${FLAGSHIP_BOOK.cover}`,
        author: { "@id": PERSON_ID },
        url: `${SITE_URL}${FLAGSHIP_BOOK.promoPath}`,
        sameAs: [
          FLAGSHIP_BOOK.links.amazonIndia,
          FLAGSHIP_BOOK.links.pothiInternational,
          FLAGSHIP_BOOK.links.polarEbook,
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          bestRating: "5",
          ratingCount: FLAGSHIP_BOOK.reviews.length,
        },
        review: FLAGSHIP_BOOK.reviews.map((r) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: r.author,
          },
          reviewRating: {
            "@type": "Rating",
            ratingValue: String(r.rating),
            bestRating: "5",
          },
          reviewBody: r.quote,
        })),
      },
      ...PRODUCTIVITY_BOOKS.map((book) => ({
        "@type": "Book",
        "@id": `${SITE_URL}/books#${book.id}`,
        name: book.title,
        description: book.description,
        image: `${SITE_URL}${book.cover}`,
        author: { "@id": PERSON_ID },
        url: book.checkoutUrl,
      })),
      ...RESEARCH_STUDIES.map((study) => ({
        "@type": "ScholarlyArticle",
        "@id": `${SITE_URL}/research#${study.id}`,
        name: study.title,
        creativeWorkStatus: study.status,
        author: [
          { "@type": "Person", name: "Lead Author" },
          { "@id": PERSON_ID },
        ],
        ...(study.doiUrl ? { url: study.doiUrl } : {}),
      })),
      ...(googleHealthCert
        ? [
            {
              "@type": "EducationalOccupationalCredential",
              "@id": `${SITE_URL}/research#${googleHealthCert.id}`,
              name: googleHealthCert.title,
              credentialCategory: "Professional Certification",
              identifier: "GoogleHealth-EM-2026-0245",
              recognizedBy: {
                "@type": "Organization",
                name: googleHealthCert.issuer,
              },
            },
          ]
        : []),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
