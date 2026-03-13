import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const siteUrl = "https://onyii-ezeugwa.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Onyinyechi Ezeugwa | AI Research, Systems & Security Portfolio",
    template: "%s | Onyinyechi Ezeugwa",
  },
  description:
    "Onyinyechi Ezeugwa is a Computer Information Systems graduate student at Prairie View A&M University specializing in AI research, software development, network security, and data systems.",
  keywords: [
    "Onyinyechi Ezeugwa",
    "portfolio",
    "computer information systems",
    "AI research",
    "Prairie View A&M University",
    "software developer",
    "network security",
    "cybersecurity",
    "machine learning",
    "LLM research",
    "Python developer",
    "full stack developer",
    "graduate student",
    "resume analysis",
    "ResumeWithOnyii",
    "AWS Cloud Security",
  ],
  authors: [{ name: "Onyinyechi Ezeugwa", url: siteUrl }],
  creator: "Onyinyechi Ezeugwa",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Onyinyechi Ezeugwa Portfolio",
    title: "Onyinyechi Ezeugwa | AI Research, Systems & Security",
    description:
      "CIS graduate student at Prairie View A&M University building AI-powered tools, researching LLMs in education, and designing secure systems.",
    images: [
      {
        url: "/images/portrait.png",
        width: 800,
        height: 1100,
        alt: "Onyinyechi Ezeugwa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Onyinyechi Ezeugwa | AI Research, Systems & Security",
    description:
      "CIS graduate student at Prairie View A&M University building AI-powered tools, researching LLMs in education, and designing secure systems.",
    images: ["/images/portrait.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
