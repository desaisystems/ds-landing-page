"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Menu, X, ArrowRight } from "lucide-react";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  const links = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "Services",
      href: "/services",
    },
    {
      name: "Careers",
      href: "/careers",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="rounded-xl p-2 transition hover:bg-gray-100 lg:hidden"
        aria-label="Toggle Menu"
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      <div
        className={`fixed inset-0 top-0 left-0 h-screen w-screen bg-white z-[9999] overflow-y-auto transition-transform duration-300 lg:hidden ${
          open
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between border-b px-6 py-5">
        <div onClick={() => setOpen(false)}>
  <Logo />
</div>

          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 transition hover:bg-gray-100"
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
        </div>

        <nav className="flex flex-col px-6 py-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-gray-100 py-5 text-lg font-medium transition hover:text-[var(--ds-systems)]"
            >
              {link.name}
              <ArrowRight size={18} />
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-[var(--ds-systems)] px-6 py-4 text-base font-semibold text-white transition hover:opacity-90"
          >
            Get a Quote
            <ArrowRight size={18} />
          </Link>
        </nav>
      </div>
    </>
  );
}
