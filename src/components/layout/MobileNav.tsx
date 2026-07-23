"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="rounded-xl p-2 lg:hidden"
        aria-label="Toggle menu"
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {open && (
        <div className="absolute left-0 top-20 z-50 w-full border-t bg-white shadow-lg lg:hidden">
          <nav className="flex flex-col p-6">
            <Link href="/" onClick={() => setOpen(false)} className="py-3">
              Home
            </Link>

            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="py-3"
            >
              Services
            </Link>

            <Link
              href="/portfolio"
              onClick={() => setOpen(false)}
              className="py-3"
            >
              Portfolio
            </Link>

            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="py-3"
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-xl bg-[var(--ds-systems)] px-4 py-3 text-center font-semibold text-white"
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}