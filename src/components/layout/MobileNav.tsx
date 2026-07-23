"use client";

import { Menu } from "lucide-react";

export default function MobileNav() {
  return (
    <button
      className="rounded-xl p-2 lg:hidden"
      aria-label="Open menu"
    >
      <Menu size={28} />
    </button>
  );
}