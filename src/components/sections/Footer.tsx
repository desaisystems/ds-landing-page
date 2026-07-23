import Link from "next/link";
import Container from "@/components/layout/Container";
import Logo from "@/components/layout/Logo";
import { Globe, Mail, Phone, MapPin, Clock3, ArrowUpRight } from "lucide-react";

import { FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa6";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer
      className="border-t border-blue-700 text-white"
      style={{ backgroundColor: "var(--ds-systems)" }}
      aria-labelledby="footer-heading"
    >
      <Container>
        <h2 id="footer-heading" className="sr-only">
          Desai Systems Footer
        </h2>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-5">
          {/* Company */}
          <div className="lg:col-span-2">
            <Logo white />
            <p className="mt-6 max-w-md leading-8 text-white">
              Desai Systems is a custom software development company delivering
              web development, mobile app development, AI solutions, SaaS
              platforms, enterprise software, cloud applications, UI/UX design,
              and digital transformation services for startups, businesses, and
              enterprises worldwide.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="https://www.linkedin.com/company/desaisystems"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg border border-white p-3 transition hover:border-white hover:text-white"
              >
                <FaLinkedin size={20} />
              </Link>

              <Link
                href="https://instagram.com/desaisystems"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-lg border border-white p-3 transition hover:border-white hover:text-white"
              >
                <FaInstagram size={20} />
              </Link>

                <Link
                href="https://facebook.com/desaisystems"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="rounded-lg border border-white p-3 transition hover:border-white hover:text-white"
              >
                <FaFacebook size={20} />
              </Link>

              <Link
                href="https://desaisystems.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="rounded-lg border border-white p-3 transition hover:border-white hover:text-white"
              >
                <Globe size={20} />
              </Link>
            </div>
          </div>
          {/* Quick Links */}
          <nav aria-label="Quick Links">
            <h3 className="text-lg font-bold">Quick Links</h3>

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
            <h3 className="mt-8 text-lg font-bold">Contact</h3>

            <address className="mt-5 space-y-4 not-italic text-white">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 hover:text-white" />
                <span>India</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1 hover:text-white" />
                <Link
                  href="mailto:hello@desaisystems.com"
                  className="hover:text-white"
                >
                  hello@desaisystems.com
                </Link>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1 hover:text-white" />
                <Link href="tel:+918160026509" className="hover:text-white">
                  +91 81600 26509
                </Link>
              </div>

              <div className="flex items-start gap-3">
                <Clock3 size={18} className="mt-1 hover:text-white" />
                <span>Mon – Sat • 9:00 AM – 6:00 PM</span>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white py-6 text-sm text-white500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Desai Systems. All rights reserved.
          </p>

          <nav
            aria-label="Legal Links"
            className="flex flex-wrap items-center gap-6"
          >
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms & Conditions
            </Link>

            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>
          </nav>
        </div>

        {/* SEO */}
        <div className="sr-only">
          Desai Systems is a software development company providing custom
          software development, web development, mobile application development,
          AI solutions, SaaS development, enterprise software, cloud solutions,
          UI/UX design, DevOps, API development, and software consulting
          services for startups, SMBs, and enterprises.
        </div>
      </Container>
    </footer>
  );
}
