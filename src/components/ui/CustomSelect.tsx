"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";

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
  const id = useId();

  return (
    <div className="relative">
      {label && (
        <label htmlFor={id} className="mb-2 block font-semibold">
          {label}
        </label>
      )}

      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="block w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 pr-10 outline-none transition focus:border-[var(--ds-systems)] focus:ring-2 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-4 bottom-3">
        <ChevronDown
          size={18}
          aria-hidden="true"
        />
      </span>
    </div>
  );
}