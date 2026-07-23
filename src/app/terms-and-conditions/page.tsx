import type { Metadata } from "next";

import Hero from "@/components/terms/Hero";
import Introduction from "@/components/terms/Introduction";
import Services from "@/components/terms/Services";
import Legal from "@/components/terms/Legal";
import BusinessTerms from "@/components/terms/BusinessTerms";
import UpdatesContact from "@/components/terms/UpdatesContact";
import CTA from "@/components/terms/CTA";
import Footer from "@/components/sections/Footer";

const url = "https://desaisystems.com/terms-and-conditions";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: "Terms & Conditions | Desai Systems",

  description:
    "Read the official Terms and Conditions of Desai Systems governing the use of our website, software development services, web development, mobile app development, AI solutions, cloud services, technology consulting, payments, intellectual property, and client responsibilities.",

  keywords: [
    "Terms and Conditions",
    "Desai Systems Terms",
    "Software Development Agreement",
    "Website Terms",
    "Software Development Company",
    "Web Development",
    "Mobile App Development",
    "Custom Software Development",
    "AI Solutions",
    "Cloud Services",
    "Technology Consulting",
    "Project Delivery",
    "Payments and Billing",
    "Intellectual Property",
    "User Responsibilities",
    "Legal Terms",
    "Software Services",
  ],

  authors: [
    {
      name: "Desai Systems",
      url: "https://desaisystems.com",
    },
  ],

  creator: "Desai Systems",

  publisher: "Desai Systems",

  category: "Legal",

  alternates: {
    canonical: url,
  },

  robots: {
    index: true,
    follow: true,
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

    title: "Terms & Conditions | Desai Systems",

    description:
      "Review the Terms & Conditions governing the use of Desai Systems' website and software development services.",

    images: [
      {
        url: "/images/og-terms.jpg",
        width: 1200,
        height: 630,
        alt: "Terms & Conditions | Desai Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Terms & Conditions | Desai Systems",

    description:
      "Read the official Terms & Conditions for Desai Systems' software development services.",

    creator: "@desaisystems",

    images: ["/images/og-terms.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const termsPageSchema = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": `${url}/#webpage`,

  url,

  name: "Terms & Conditions",

  description:
    "Terms & Conditions governing the use of Desai Systems' website and software development services.",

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
      name: "Terms & Conditions",
      item: url,
    },
  ],
};

export default function TermsConditionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(termsPageSchema),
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
        <Introduction />
        <Services />
        <Legal />
        <BusinessTerms />
        <UpdatesContact />
        <CTA />
      </main>

      <Footer />
    </>
  );
}