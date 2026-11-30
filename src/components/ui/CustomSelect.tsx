"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

interface CustomSelectProps {
  label?: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

export default function CustomSelect({
  label,
  options,
  value,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      {label && (
        <label className="mb-2 block font-semibold">
          {label}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex w-full cursor-pointer items-center justify-between rounded-xl border bg-white px-4 py-3 text-left transition-all duration-200 ${
          open
            ? "border-(--ds-systems) ring-2 ring-blue-100"
            : "border-gray-300 hover:border-(--ds-systems)"
        }`}
      >
        <span>{value}</span>

        <ChevronDown
          size={18}
          className={`transition duration-200  ${
            open ? "rotate-180 text-(--ds-systems)" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl  border border-gray-200 bg-white shadow-2xl">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between cursor-pointer px-4 py-3 text-left transition ${
                value === option
                  ? "bg-blue-50 font-semibold text-(--ds-systems)"
                  : "hover:bg-gray-50"
              }`}
            >
              {option}

              {value === option && (
                <Check
                  size={16}
                  className="text-(--ds-systems) cursor-pointer"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}