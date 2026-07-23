import type { Metadata } from "next";

import Hero from "@/components/contact/Hero";
import Services from "@/components/contact/Services";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import WhyChooseUs from "@/components/contact/WhyChooseUs";
import FAQ from "@/components/contact/FAQ";
import CTA from "@/components/contact/CTA";
import Footer from "@/components/sections/Footer";

const url = "https://desaisystems.com/contact";

export const metadata: Metadata = {
  metadataBase: new URL("https://desaisystems.com"),

  title: "Contact Desai Systems | Custom Software Development Company",

  description:
    "Contact Desai Systems for custom software development, web development, mobile app development, AI solutions, SaaS development, cloud solutions, UI/UX design, and software consulting services.",

  keywords: [
    "Contact Desai Systems",
    "Software Development Company",
    "Custom Software Development",
    "Web Development",
    "Mobile App Development",
    "AI Solutions",
    "Cloud Solutions",
    "SaaS Development",
    "Software Consulting",
    "UI UX Design",
    "Enterprise Software",
    "Contact Software Company",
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

    title: "Contact Desai Systems | Let's Build Something Great",

    description:
      "Get in touch with Desai Systems for custom software development, AI solutions, web applications, mobile apps, SaaS platforms, cloud software, and digital transformation.",

    images: [
      {
        url: "/images/og-contact.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Desai Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Contact Desai Systems",

    description:
      "Let's discuss your next web, mobile, AI, SaaS, or enterprise software project.",

    creator: "@desaisystems",

    images: ["/images/og-contact.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",

  "@type": "ContactPage",

  "@id": `${url}/#webpage`,

  url,

  name: "Contact Desai Systems",

  description:
    "Contact Desai Systems for custom software development, web development, mobile applications, AI solutions, SaaS development, cloud software, and software consulting.",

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
      name: "Contact",
      item: url,
    },
  ],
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
    "Desai Systems is a custom software development company delivering web development, mobile app development, AI solutions, cloud applications, enterprise software, SaaS platforms, UI/UX design, and software consulting.",

  areaServed: "Worldwide",

  sameAs: [
    "https://linkedin.com/company/desaisystems",
    "https://github.com/desaisystems",
    "https://x.com/desaisystems",
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema),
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
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <main>
        <Hero />
        <Services />
        <ContactInfo />
        <ContactForm />
        <WhyChooseUs />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}