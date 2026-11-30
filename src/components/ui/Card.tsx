import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
};

export default function Card({
  className,
  interactive = false,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={[
        "rounded-3xl border border-gray-200 bg-white shadow-sm",
        interactive &&
          "transition-all duration-300 hover:-translate-y-2 hover:border-[var(--ds-systems)] hover:shadow-xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
