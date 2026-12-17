import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Outfit({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "HOZAYFA'S FARM — Hozayfa Kayatye, Creative Developer & UI/UX Designer",
  description:
    "Growing Ideas. Building Digital Experiences. Explore the portfolio of Hozayfa Kayatye by driving a tractor around an interactive 3D Egyptian farm — or jump straight to the content.",
  openGraph: {
    title: "HOZAYFA'S FARM — A Journey of Creativity",
    description: "The interactive 3D portfolio of Hozayfa Kayatye, Creative Developer & UI/UX Designer.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#12201a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hozayfa Kayatye",
  jobTitle: "Creative Developer & UI/UX Designer",
  email: "mailto:hozayfakayatye@gmail.com",
  sameAs: ["https://eg.linkedin.com/in/hozayfakayatye"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-ink font-sans text-cream antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
