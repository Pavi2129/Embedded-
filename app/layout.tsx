import type { Metadata, Viewport } from "next";
import { Manrope, DM_Mono } from "next/font/google";
import "./globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "Pavithra K | Embedded Software Developer";
const description =
  "Portfolio of Pavithra K, an Embedded Software Developer focused on firmware, microcontrollers, Qt/C++ applications and IoT systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ["Embedded Software Developer", "Firmware", "Embedded C", "Qt", "C++", "IoT", "Microcontrollers"],
  authors: [{ name: "Pavithra K" }],
  openGraph: { title, description, type: "website", siteName: "Pavithra K" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#1b4a57", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pavithra K",
  jobTitle: "Embedded Software Developer",
  sameAs: ["https://github.com/Pavi2129", "https://linkedin.com/in/pavithra-k-412577398"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
