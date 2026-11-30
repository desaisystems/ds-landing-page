import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[var(--ds-systems)]">
        {eyebrow}
      </span>
      <h2
        id={id}
        className="mt-5 text-3xl font-bold text-[var(--ds-desai)] sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
          {description}
        </p>
      )}
    </div>
  );
}
