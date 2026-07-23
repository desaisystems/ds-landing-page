"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { NavigationItem } from "@/data/navigation";

type Props = {
  item: NavigationItem;
};

export default function NavDropdown({ item }: Props) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1 font-medium transition hover:text-[var(--ds-systems)]"
      >
        {item.label}

        <ChevronDown
          size={18}
          className={`transition duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`
          absolute left-0 top-full mt-4 w-72
          rounded-2xl border border-gray-200
          bg-white shadow-xl
          transition-all duration-200
          ${
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          }
        `}
      >
        <div className="p-2">
          {item.children?.map((child) => (
            <Link
              key={child.id}
              href={child.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 transition hover:bg-gray-50 hover:text-[var(--ds-systems)]"
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}