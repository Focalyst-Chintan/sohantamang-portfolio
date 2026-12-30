import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sohan Tamang | The Medical Techie",
  description:
    "Personal portfolio of Sohan Tamang (The Medical Techie): MedTech builder, author, researcher, and medical student at IPGME&R, Kolkata.",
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
      </head>
      <body className="min-h-full bg-[#FFFFFF] text-[#000000] font-garamond not-italic flex flex-col">
        {children}
      </body>
    </html>
  );
}
