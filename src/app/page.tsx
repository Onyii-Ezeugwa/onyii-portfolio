import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Vision } from "@/components/sections/vision";
import { Works } from "@/components/sections/works";
import { Tools } from "@/components/sections/tools";
import { Journey } from "@/components/sections/journey";
import { OpenSource } from "@/components/sections/opensource";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Onyinyechi Ezeugwa",
  url: "https://onyii-ezeugwa.vercel.app",
  image: "https://onyii-ezeugwa.vercel.app/images/portrait.png",
  jobTitle: "Graduate Research Assistant",
  description:
    "Computer Information Systems graduate student at Prairie View A&M University specializing in AI research, software development, and network security.",
  email: "oezeugwa@pvamu.edu",
  sameAs: [
    "https://github.com/Onyii-Ezeugwa",
    "https://www.linkedin.com/in/onyinyechi-ezeugwa-27b195323/",
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Prairie View A&M University",
      department: "Computer Information Systems",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Nnamdi Azikiwe University",
    },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Large Language Models",
    "Python",
    "C++",
    "Network Security",
    "Cybersecurity",
    "Database Management",
    "Machine Learning",
    "Data Analysis",
    "AWS Cloud Security",
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "AWS Academy Cloud Security Foundations",
    credentialCategory: "certificate",
    url: "https://www.credly.com/badges/23417fef-3f4b-4319-89b5-df15be5a7dc7/public_url",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Vision />
        <Works />
        <Tools />
        <Journey />
        <OpenSource />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
