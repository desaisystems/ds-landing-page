"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Menu, X, ArrowRight } from "lucide-react";
import { navigation } from "@/data/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { siteCopy } from "@/data/content/shared";


export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="rounded-xl p-2 transition hover:bg-gray-100 lg:hidden"
        aria-label={siteCopy["components_layout_MobileNav"]["attribute_001"]}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      <div
        id="mobile-navigation"
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal={open || undefined}
        aria-hidden={!open}
        inert={!open}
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
            aria-label={siteCopy["components_layout_MobileNav"]["attribute_002"]}
          >
            <X size={28} />
          </button>
        </div>

        <nav className="flex flex-col px-6 py-8">
          {navigation.map((item) => (
            <div key={item.id} className="border-b border-gray-100">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-5 text-lg font-medium transition hover:text-[var(--ds-systems)]"
              >
                {item.label}
                <ArrowRight size={18} />
              </Link>
              {item.children && (
                <div className="grid grid-cols-1 gap-1 pb-4 pl-4 sm:grid-cols-2">
                  {item.children.map((child) => (
                    <Link
                      key={child.id}
                      href={child.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-[var(--ds-systems)]"
                    >
                      {child.icon && (
                        <child.icon
                          size={16}
                          aria-hidden="true"
                          className="shrink-0 text-[var(--ds-systems)]"
                        />
                      )}
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <ButtonLink
            href="/contact-us"
            onClick={() => setOpen(false)}
            className="mt-8 w-full"
          >
            {siteCopy["components_layout_MobileNav"]["text_003"]}<ArrowRight size={18} />
          </ButtonLink>
        </nav>
      </div>
    </>
  );
}
