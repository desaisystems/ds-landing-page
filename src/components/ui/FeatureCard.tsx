import type { LucideIcon } from "lucide-react";

import Card from "@/components/ui/Card";

type FeatureCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  iconSize?: number;
  iconStyle?: "scale" | "fill" | "color" | "static";
  compact?: boolean;
  fixedIconFrame?: boolean;
  className?: string;
};

const iconStyleClasses = {
  scale: "transition-transform duration-300 group-hover:scale-110",
  fill: "transition-colors duration-300 group-hover:bg-[var(--ds-action)] group-hover:text-white",
  color: "transition-colors duration-300 group-hover:text-white",
  static: "",
};

export default function FeatureCard({
  title,
  description,
  icon: Icon,
  iconSize = 30,
  iconStyle = "scale",
  compact = false,
  fixedIconFrame = false,
  className,
}: FeatureCardProps) {
  return (
    <Card interactive className={`group ${compact ? "p-7" : "p-8"} ${className ?? ""}`}>
      <div
        className={`${fixedIconFrame ? "flex h-14 w-14 items-center justify-center rounded-2xl" : "inline-flex rounded-2xl p-4"} text-[var(--ds-systems)] ${iconStyleClasses[iconStyle]}`}
        style={{ backgroundColor: "rgba(1,75,184,0.08)" }}
      >
        <Icon size={iconSize} />
      </div>
      <h3
        className={`${compact ? "mt-6 text-xl" : "mt-6 text-2xl"} font-bold text-[var(--ds-desai)]`}
      >
        {title}
      </h3>
      <p className={`${compact ? "mt-3 leading-7" : "mt-4 leading-8"} text-gray-600`}>
        {description}
      </p>
    </Card>
  );
}
