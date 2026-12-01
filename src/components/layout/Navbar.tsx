"use client";

import Container from "./Container";
import DesktopNav from "./DesktopNav";
import Logo from "./Logo";
import MobileNav from "./MobileNav";

import Link from "next/link";
import { siteCopy } from "@/data/content/shared";


export default function Navbar() {
  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-gray-200
        bg-[var(--ds-header-background)]
        backdrop-blur-xl
      "
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Logo />

          <DesktopNav />

          <div className="flex items-center gap-4">
            <Link
              href="/contact-us"
              className="
                hidden rounded-xl
                bg-[var(--ds-action)]
                px-6 py-3
                font-semibold
                text-white
                transition
                hover:opacity-90
                lg:block
              "
            >
              {siteCopy["components_layout_Navbar"]["text_001"]}</Link>

            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}