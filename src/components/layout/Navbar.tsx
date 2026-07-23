"use client";

import Container from "./Container";
import DesktopNav from "./DesktopNav";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

import Link from "next/link";

export default function Navbar() {
  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-gray-200
        bg-white/80
        backdrop-blur-xl
      "
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Logo />

          <DesktopNav />

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="
                hidden rounded-xl
                bg-[var(--ds-systems)]
                px-6 py-3
                font-semibold
                text-white
                transition
                hover:opacity-90
                lg:block
              "
            >
              Get a Quote
            </Link>

            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}