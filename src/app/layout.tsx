import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://desaisystems.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Desai Systems | Custom Software Development Company",
    template: "%s",
  },

  applicationName: "Desai Systems",

  description:
    "Desai Systems is a custom software development company specializing in web development, mobile applications, AI solutions, SaaS platforms, cloud software, enterprise applications, UI/UX design, CRM & ERP solutions, and digital transformation.",

  keywords: [
    "Desai Systems",
    "Software Development Company",
    "Custom Software Development",
    "Web Development",
    "Mobile App Development",
    "AI Development",
    "Cloud Development",
    "SaaS Development",
    "Enterprise Software",
    "CRM Development",
    "ERP Development",
    "UI UX Design",
    "Next.js Development",
    "React Development",
    "Flutter Development",
    "Node.js Development",
  ],

  authors: [
    {
      name: "Desai Systems",
      url: siteUrl,
    },
  ],

  creator: "Desai Systems",

  publisher: "Desai Systems",

  category: "Technology",

  alternates: {
    canonical: siteUrl,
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

    url: siteUrl,

    siteName: "Desai Systems",

    title: "Desai Systems | Custom Software Development Company",

    description:
      "Custom software development company delivering web applications, mobile apps, AI solutions, SaaS products, cloud software, and enterprise systems.",

    images: [
      {
        url: "/images/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Desai Systems",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Desai Systems",

    description:
      "Custom Software • Web Development • Mobile Apps • AI • SaaS • Cloud",

    creator: "@desaisystems",

    images: ["/images/og-home.jpg"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },

  // Add these after verifying ownership
  // verification: {
  //   google: "YOUR_GOOGLE_SEARCH_CONSOLE_CODE",
  //   bing: "YOUR_BING_CODE",
  // },
};

const organizationSchema = {
  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": `${siteUrl}/#organization`,

  name: "Desai Systems",

  url: siteUrl,

  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/images/ds_logo.png`,
  },

  image: `${siteUrl}/images/ds_logo.png`,

  description:
    "Desai Systems is a custom software development company providing web development, mobile app development, AI solutions, cloud software, SaaS development, enterprise applications, UI/UX design, CRM & ERP development, and software consulting.",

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

const websiteSchema = {
  "@context": "https://schema.org",

  "@type": "WebSite",

  "@id": `${siteUrl}/#website`,

  url: siteUrl,

  name: "Desai Systems",

  publisher: {
    "@id": `${siteUrl}/#organization`,
  },

  inLanguage: "en",

  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script id="gtm" strategy="afterInteractive">
          {`
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-M8485NB3');
    `}
        </Script>

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M8485NB3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        <Navbar />

        {children}
      </body>
    </html>
  );
}
