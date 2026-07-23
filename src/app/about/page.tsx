import type { Metadata } from "next";

import Hero from "@/components/about/Hero";
import Story from "@/components/about/Story";
import MissionVision from "@/components/about/MissionVision";
import Values from "@/components/about/Values";
import Process from "@/components/about/Process";
import Industries from "@/components/about/Industries";
import FAQ from "@/components/about/FAQ";
import CTA from "@/components/about/CTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: "About Desai Systems | Custom Software Development Company",

  description:
    "Learn about Desai Systems, a custom software development company specializing in web applications, mobile apps, AI solutions, SaaS platforms, cloud software, enterprise applications, UI/UX design, and digital transformation.",

  keywords: [
    "Desai Systems",
    "About Desai Systems",
    "Software Development Company",
    "Custom Software Development",
    "Web Development Company",
    "Mobile App Development",
    "AI Development Company",
    "Cloud Solutions",
    "Enterprise Software",
    "SaaS Development",
    "UI UX Design",
    "Software Consulting",
    "Digital Transformation",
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
    canonical: "https://desaisystems.com/about",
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
    url: "https://desaisystems.com/about",
    title: "About Desai Systems | Custom Software Development Company",
    description:
      "Discover our story, mission, vision, values, development process, industries we serve, and why businesses trust Desai Systems.",

    siteName: "Desai Systems",

    images: [
      {
        url: "/images/og/about-og.jpg",
        width: 1200,
        height: 630,
        alt: "About Desai Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About Desai Systems | Desai Systems",
    description:
      "Building world-class web, mobile, AI, SaaS and enterprise software solutions.",

    creator: "@desaisystems",

    images: ["/images/og/about-og.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const organizationSchema = {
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
    "Desai Systems is a custom software development company delivering web development, mobile applications, AI solutions, cloud software, SaaS products, enterprise software, UI/UX design, and software consulting services.",

  foundingLocation: {
    "@type": "Place",
    name: "India",
  },

  areaServed: {
    "@type": "Place",
    name: "Worldwide",
  },

  sameAs: [
    "https://linkedin.com/company/desaisystems",
    "https://github.com/desaisystems",
    "https://x.com/desaisystems",
  ],
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",

  "@id": "https://desaisystems.com/about/#webpage",

  url: "https://desaisystems.com/about",

  name: "About Desai Systems",

  description:
    "Learn about Desai Systems, our mission, vision, values, development process, and the industries we serve.",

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
      name: "About",
      item: "https://desaisystems.com/about",
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <main>
        <Hero />
        <Story />
        <MissionVision />
        <Values />
        <Process />
        <Industries />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}