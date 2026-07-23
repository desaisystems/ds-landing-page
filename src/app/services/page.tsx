import type { Metadata } from "next";

import Hero from "@/components/services/Hero";
import ServicesGrid from "@/components/services/ServicesGrid";
import Process from "@/components/services/Process";
import Technologies from "@/components/services/Technologies";
import Industries from "@/components/services/Industries";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import FAQ from "@/components/services/FAQ";
import CTA from "@/components/services/CTA";
import Footer from "@/components/sections/Footer";

const url = "https://desaisystems.com/services";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: "Software Development Services | Desai Systems",

  description:
    "Discover software development services offered by Desai Systems including web development, mobile app development, AI solutions, cloud services, UI/UX design, SaaS development, CRM & ERP solutions, CMS development, and e-commerce development.",

  keywords: [
    "Software Development Services",
    "Custom Software Development",
    "Web Development",
    "Mobile App Development",
    "Next.js Development",
    "React Development",
    "Cloud Solutions",
    "Cloud Development",
    "AI Solutions",
    "Machine Learning",
    "UI UX Design",
    "CMS Development",
    "E-Commerce Development",
    "CRM Development",
    "ERP Development",
    "SaaS Product Development",
    "Enterprise Software",
    "Technology Consulting",
    "Digital Transformation",
    "Desai Systems",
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

    title: "Software Development Services | Desai Systems",

    description:
      "Explore web development, mobile applications, AI, SaaS, cloud platforms, CRM, ERP, UI/UX design, and enterprise software development services.",

    images: [
      {
        url: "/images/og-services.jpg",
        width: 1200,
        height: 630,
        alt: "Software Development Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Software Development Services | Desai Systems",

    description:
      "Professional software development services for startups, businesses, and enterprises.",

    creator: "@desaisystems",

    images: ["/images/og-services.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const servicesPageSchema = {
  "@context": "https://schema.org",

  "@type": "CollectionPage",

  "@id": `${url}/#webpage`,

  url,

  name: "Software Development Services",

  description:
    "Browse software development services including web development, mobile applications, AI, SaaS, cloud software, CRM, ERP, UI/UX design, CMS, and e-commerce solutions.",

  isPartOf: {
    "@type": "WebSite",
    "@id": "https://desaisystems.com/#website",
  },

  about: {
    "@id": "https://desaisystems.com/#organization",
  },
};

const servicesListSchema = {
  "@context": "https://schema.org",

  "@type": "ItemList",

  name: "Software Development Services",

  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      url: "https://desaisystems.com/services/web-development",
      name: "Web Development",
    },
    {
      "@type": "ListItem",
      position: 2,
      url: "https://desaisystems.com/services/mobile-app-development",
      name: "Mobile App Development",
    },
    {
      "@type": "ListItem",
      position: 3,
      url: "https://desaisystems.com/services/ai-development",
      name: "AI Development",
    },
    {
      "@type": "ListItem",
      position: 4,
      url: "https://desaisystems.com/services/cloud-development",
      name: "Cloud Development",
    },
    {
      "@type": "ListItem",
      position: 5,
      url: "https://desaisystems.com/services/saas-development",
      name: "SaaS Development",
    },
    {
      "@type": "ListItem",
      position: 6,
      url: "https://desaisystems.com/services/ui-ux-design",
      name: "UI/UX Design",
    },
    {
      "@type": "ListItem",
      position: 7,
      url: "https://desaisystems.com/services/crm-erp-development",
      name: "CRM & ERP Development",
    },
    {
      "@type": "ListItem",
      position: 8,
      url: "https://desaisystems.com/services/cms-development",
      name: "CMS Development",
    },
    {
      "@type": "ListItem",
      position: 9,
      url: "https://desaisystems.com/services/ecommerce-development",
      name: "E-Commerce Development",
    },
  ],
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
      name: "Services",
      item: url,
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesPageSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesListSchema),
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
        <ServicesGrid />
        <Process />
        <Technologies />
        <Industries />
        <WhyChooseUs />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}