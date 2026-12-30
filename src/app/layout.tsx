import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sohantamang.com"),
  title: "Sohan Tamang | The Medical Techie",
  description:
    "Content creator, author, storyteller, and tech enthusiast pursuing MBBS at IPGME&R, Kolkata, with a research focus on AI in medicine and healthcare. Founder of Focalyst and Chintan.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://www.sohantamang.com",
    siteName: "Sohan Tamang",
    title: "Sohan Tamang | The Medical Techie",
    description:
      "Content creator, author, storyteller, and tech enthusiast pursuing MBBS at IPGME&R, Kolkata, with a research focus on AI in medicine and healthcare. Founder of Focalyst and Chintan.",
    images: [
      {
        url: "/images/og-card.png",
        width: 1200,
        height: 630,
        alt: "Sohan Tamang | The Medical Techie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sohan Tamang | The Medical Techie",
    description:
      "Content creator, author, storyteller, and tech enthusiast pursuing MBBS at IPGME&R, Kolkata. Founder of Focalyst and Chintan.",
    images: ["/images/og-card.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ebGaramond.variable} h-full`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Doto:ROND,wght@100,400..900&display=swap"
        />
        <JsonLd />
      </head>
      <body className="min-h-full bg-[#FFFFFF] text-[#000000] font-garamond not-italic flex flex-col">
        {children}
      </body>
    </html>
  );
}
