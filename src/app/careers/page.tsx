import type { Metadata } from "next";

import Hero from "@/components/careers/Hero";
import WhyJoin from "@/components/careers/WhyJoin";
import LifeAtDesai from "@/components/careers/LifeAtDesai";
import Technologies from "@/components/careers/Technologies";
import OpenPositions from "@/components/careers/OpenPositions";
import HiringProcess from "@/components/careers/HiringProcess";
import Benefits from "@/components/careers/Benefits";
import FAQ from "@/components/careers/FAQ";
import CTA from "@/components/careers/CTA";
import Footer from "@/components/sections/Footer";

const url = "https://desaisystems.com/careers";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title:
    "Careers | Software Developer Jobs, AI & Web Development Careers | Desai Systems",

  description:
    "Explore software developer careers at Desai Systems. Join our team for web development, mobile app development, AI engineering, UI/UX design, DevOps, cloud computing, and custom software development opportunities.",

  keywords: [
    "Desai Systems Careers",
    "Software Developer Jobs",
    "Software Engineer Jobs",
    "Web Developer Jobs",
    "React Developer Jobs",
    "Next.js Careers",
    "Flutter Developer Jobs",
    "Node.js Developer Jobs",
    "Frontend Developer Jobs",
    "Backend Developer Jobs",
    "Full Stack Developer Jobs",
    "AI Engineer Jobs",
    "DevOps Engineer Jobs",
    "UI UX Designer Jobs",
    "Software Company Careers",
    "IT Jobs India",
    "Remote Software Jobs",
    "Software Development Careers",
    "Technology Jobs",
    "Engineering Careers",
  ],

  authors: [
    {
      name: "Desai Systems",
      url: "https://desaisystems.com",
    },
  ],

  creator: "Desai Systems",

  publisher: "Desai Systems",

  category: "Technology",

  alternates: {
    canonical: url,
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url,

    siteName: "Desai Systems",

    title:
      "Careers | Software Developer Jobs & Technology Careers | Desai Systems",

    description:
      "Join Desai Systems and build web applications, AI solutions, mobile apps, SaaS products, enterprise software, and cloud platforms.",

    images: [
      {
        url: "/images/og-careers.jpg",
        width: 1200,
        height: 630,
        alt: "Careers at Desai Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Careers | Desai Systems",

    description:
      "Software engineering, AI, web development, mobile development, DevOps, UI/UX and technology careers at Desai Systems.",

    creator: "@desaisystems",

    images: ["/images/og-careers.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const careersPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",

  "@id": `${url}/#webpage`,

  url,

  name: "Careers at Desai Systems",

  description:
    "Explore career opportunities in software engineering, AI, web development, mobile development, cloud computing, DevOps, UI/UX, and enterprise software.",

  isPartOf: {
    "@type": "WebSite",
    "@id": "https://desaisystems.com/#website",
  },

  about: {
    "@id": "https://desaisystems.com/#organization",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",

  "@type": "BreadcrumbList",

  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://desaisystems.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Careers",
      item: url,
    },
  ],
};

const hiringOrganizationSchema = {
  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": "https://desaisystems.com/#organization",

  name: "Desai Systems",

  url: "https://desaisystems.com",

  logo: {
    "@type": "ImageObject",
    url: "https://desaisystems.com/images/ds_logo.png",
  },

  image: "https://desaisystems.com/images/ds_logo.png",

  description:
    "Desai Systems is a custom software development company building web applications, mobile apps, AI solutions, SaaS platforms, cloud software, enterprise systems, and digital products.",

  sameAs: [
    "https://linkedin.com/company/desaisystems",
    "https://github.com/desaisystems",
    "https://x.com/desaisystems",
  ],
};

const jobPostingSchema = {
  "@context": "https://schema.org",

  "@type": "JobPosting",

  title: "Software Developer",

  description:
    "Desai Systems regularly hires talented software engineers, frontend developers, backend developers, full-stack developers, AI engineers, UI/UX designers, DevOps engineers, and cloud engineers.",

  hiringOrganization: {
    "@id": "https://desaisystems.com/#organization",
  },

  employmentType: "FULL_TIME",

  jobLocationType: "TELECOMMUTE",

  applicantLocationRequirements: {
    "@type": "Country",
    name: "India",
  },

  url,

  directApply: true,
};

export default function CareersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(careersPageSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hiringOrganizationSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jobPostingSchema),
        }}
      />

      <main>
        <Hero />
        <WhyJoin />
        <LifeAtDesai />
        <Technologies />
        <OpenPositions />
        <HiringProcess />
        <Benefits />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}