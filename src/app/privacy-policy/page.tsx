import type { Metadata } from "next";

import Hero from "@/components/privacy/Hero";
import Introduction from "@/components/privacy/Introduction";
import InformationCollected from "@/components/privacy/InformationCollected";
import HowWeUseInformation from "@/components/privacy/HowWeUseInformation";
import DataSecurity from "@/components/privacy/DataSecurity";
import Cookies from "@/components/privacy/Cookies";
import UserRights from "@/components/privacy/UserRights";
import ThirdPartyServices from "@/components/privacy/ThirdPartyServices";
import PolicyUpdates from "@/components/privacy/PolicyUpdates";
import CTA from "@/components/privacy/CTA";
import Footer from "@/components/sections/Footer";

const url = "https://desaisystems.com/privacy-policy";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: "Privacy Policy | Desai Systems",

  description:
    "Read the Desai Systems Privacy Policy to understand how we collect, use, protect, and manage your personal information while providing software development, web development, mobile app development, AI solutions, cloud services, and technology consulting.",

  keywords: [
    "Privacy Policy",
    "Desai Systems Privacy Policy",
    "Data Protection",
    "Information Security",
    "Personal Information",
    "Software Development Company",
    "Website Privacy",
    "Web Development",
    "Mobile App Development",
    "AI Solutions",
    "Cloud Services",
    "Technology Consulting",
    "Cookies Policy",
    "User Rights",
    "Data Security",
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

    title: "Privacy Policy | Desai Systems",

    description:
      "Learn how Desai Systems collects, protects, stores, and manages your information while delivering secure software development services.",

    images: [
      {
        url: "/images/og-privacy.jpg",
        width: 1200,
        height: 630,
        alt: "Desai Systems Privacy Policy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Privacy Policy | Desai Systems",

    description:
      "Read how Desai Systems protects and manages your personal information.",

    creator: "@desaisystems",

    images: ["/images/og-privacy.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const privacyPolicySchema = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": `${url}/#webpage`,

  url,

  name: "Privacy Policy",

  description:
    "Privacy Policy explaining how Desai Systems collects, uses, stores, and protects personal information.",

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
      name: "Privacy Policy",
      item: url,
    },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(privacyPolicySchema),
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
        <InformationCollected />
        <HowWeUseInformation />
        <DataSecurity />
        <Cookies />
        <UserRights />
        <ThirdPartyServices />
        <PolicyUpdates />
        <CTA />
      </main>

      <Footer />
    </>
  );
}