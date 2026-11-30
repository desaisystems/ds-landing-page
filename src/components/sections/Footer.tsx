import Link from "next/link";
import Container from "@/components/layout/Container";
import Logo from "@/components/layout/Logo";
import { Globe, Mail, Phone, MapPin, Clock3, ArrowUpRight } from "lucide-react";

import { FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa6";
import { siteCopy } from "@/data/content/shared";


const quickLinks = [
  { name: siteCopy["components_sections_Footer"]["property_name_001"], href: "/" },
  { name: siteCopy["components_sections_Footer"]["property_name_002"], href: "/about" },
  { name: siteCopy["components_sections_Footer"]["property_name_003"], href: "/services" },
  { name: siteCopy["components_sections_Footer"]["property_name_026"], href: "/industries" },
  { name: siteCopy["components_sections_Footer"]["property_name_004"], href: "/blog" },
  { name: siteCopy["components_sections_Footer"]["property_name_005"], href: "/contact" },
];

export default function Footer() {
  return (
    <footer
      className="border-t border-white/20 text-white"
      style={{ backgroundColor: "var(--ds-footer)" }}
      aria-labelledby="footer-heading"
    >
      <Container>
        <h2 id="footer-heading" className="sr-only">
          {siteCopy["components_sections_Footer"]["text_006"]}</h2>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-5">
          {/* Company */}
          <div className="lg:col-span-2">
            <Logo white />
            <p className="mt-6 max-w-md leading-8 text-white">
              {siteCopy["components_sections_Footer"]["text_007"]}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="https://www.linkedin.com/company/desaisystems"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={siteCopy["components_sections_Footer"]["attribute_008"]}
                className="rounded-lg border border-white p-3 transition hover:border-white hover:text-white"
              >
                <FaLinkedin size={20} />
              </Link>

              <Link
                href="https://instagram.com/desaisystems"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={siteCopy["components_sections_Footer"]["attribute_009"]}
                className="rounded-lg border border-white p-3 transition hover:border-white hover:text-white"
              >
                <FaInstagram size={20} />
              </Link>

                <Link
                href="https://facebook.com/desaisystems"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={siteCopy["components_sections_Footer"]["attribute_010"]}
                className="rounded-lg border border-white p-3 transition hover:border-white hover:text-white"
              >
                <FaFacebook size={20} />
              </Link>

              <Link
                href="https://desaisystems.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={siteCopy["components_sections_Footer"]["attribute_011"]}
                className="rounded-lg border border-white p-3 transition hover:border-white hover:text-white"
              >
                <Globe size={20} />
              </Link>
            </div>
          </div>
          {/* Quick Links */}
          <nav aria-label={siteCopy["components_sections_Footer"]["attribute_012"]}>
            <h3 className="text-lg font-bold">{siteCopy["components_sections_Footer"]["text_013"]}</h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-white transition hover:text-white"
                  >
                    <ArrowUpRight size={16} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Technologies & Contact */}
          <div>
            <h3 className="mt-8 text-lg font-bold">{siteCopy["components_sections_Footer"]["text_014"]}</h3>

            <address className="mt-5 space-y-4 not-italic text-white">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 hover:text-white" />
                <span>{siteCopy["components_sections_Footer"]["text_015"]}</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1 hover:text-white" />
                <Link
                  href="mailto:hello@desaisystems.com"
                  className="hover:text-white"
                >
                  {siteCopy["components_sections_Footer"]["text_016"]}</Link>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1 hover:text-white" />
                <Link href="tel:+918160026509" className="hover:text-white">
                  {siteCopy["components_sections_Footer"]["text_017"]}</Link>
              </div>

              <div className="flex items-start gap-3">
                <Clock3 size={18} className="mt-1 hover:text-white" />
                <span>{siteCopy["components_sections_Footer"]["text_018"]}</span>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white py-6 text-sm text-white500 md:flex-row">
          <p>
            {siteCopy["components_sections_Footer"]["text_019"]}{new Date().getFullYear()} {siteCopy["components_sections_Footer"]["text_020"]}</p>

          <nav
            aria-label={siteCopy["components_sections_Footer"]["attribute_021"]}
            className="flex flex-wrap items-center gap-6"
          >
            <Link href="/privacy-policy" className="hover:text-white">
              {siteCopy["components_sections_Footer"]["text_022"]}</Link>

            <Link href="/terms-and-conditions" className="hover:text-white">
              {siteCopy["components_sections_Footer"]["text_023"]}</Link>

            <Link href="/sitemap.xml" className="hover:text-white">
              {siteCopy["components_sections_Footer"]["text_024"]}</Link>
          </nav>
        </div>

        {/* SEO */}
        <div className="sr-only">
          {siteCopy["components_sections_Footer"]["text_025"]}</div>
      </Container>
    </footer>
  );
}
