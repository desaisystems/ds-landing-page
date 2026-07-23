"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation } from "@/data/navigation";
import NavDropdown from "./NavDropdown";

export default function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-8 lg:flex">
      {navigation.map((item) => {
        const isActive =
          item.href &&
          (item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href));

        return item.children ? (
          <NavDropdown key={item.id} item={item} />
        ) : (
          <Link
            key={item.id}
            href={item.href}
            className={`font-medium transition ${
              isActive
                ? "text-[var(--ds-systems)]"
                : "text-gray-700 hover:text-[var(--ds-systems)]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}