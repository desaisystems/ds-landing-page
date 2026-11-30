import Link from "next/link";
import type { ComponentProps, ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "light" | "outline" | "outline-light";
type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-systems)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-[var(--ds-action)] text-white hover:opacity-90",
  light: "bg-white text-[var(--ds-systems)] hover:bg-gray-100",
  outline:
    "border border-gray-300 bg-white text-gray-700 hover:border-[var(--ds-systems)] hover:text-[var(--ds-systems)]",
  "outline-light":
    "border border-white/30 text-white hover:bg-white/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-6 py-3",
  md: "px-7 py-4",
  lg: "px-8 py-4",
};

function buttonClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string,
) {
  return [baseClasses, variantClasses[variant], sizeClasses[size], className]
    .filter(Boolean)
    .join(" ");
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={buttonClassName(variant, size, className)}
    />
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={buttonClassName(variant, size, className)}
    />
  );
}
