import Link from "next/link";
import { siteCopy } from "@/data/content/shared";
import Container from "@/components/layout/Container";


type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label={siteCopy["components_seo_Breadcrumbs"]["attribute_001"]}
      className="w-full border-b border-gray-200 bg-[var(--ds-page)]"
    >
      <Container>
        <ol className="flex flex-wrap items-center gap-2 py-4 text-sm text-gray-600">
          {items.map((item, index) => {
            const isCurrent = index === items.length - 1;

            return (
              <li
                key={item.href ?? item.label}
                className="flex items-center gap-2"
              >
                {index > 0 && (
                  <span aria-hidden="true" className="text-gray-400">
                    {siteCopy["components_seo_Breadcrumbs"]["text_002"]}</span>
                )}
                {isCurrent ? (
                  <span aria-current="page" className="font-medium text-gray-900">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href ?? "/"}
                    className="transition hover:text-[var(--ds-systems)]"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </nav>
  );
}
