import type { Metadata } from "next";
import { Doto, EB_Garamond } from "next/font/google";
import "./globals.css";

const doto = Doto({
  variable: "--font-doto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sohan Tamang — The Medical Techie",
  description:
    "Personal portfolio of Sohan Tamang (The Medical Techie): MedTech builder, author, researcher, and medical student at IPGME&R, Kolkata.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${doto.variable} ${ebGaramond.variable} h-full`}
    >
      <body className="min-h-full bg-[#FFFFFF] text-[#000000] font-garamond flex flex-col">
        {children}
      </body>
    </html>
  );
}
