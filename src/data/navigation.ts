import { Grid2X2, type LucideIcon } from "lucide-react";
import { services } from "@/data/services";

export type NavigationItem = {
  id: string;
  label: string;
  href: string;
  icon?: LucideIcon;
  children?: NavigationItem[];
};

export const navigation: NavigationItem[] = [
   {
    id: "home",
    label: "Home",
    href: "/",
  },
    {
    id: "about",
      label: "About Us",
      href: "/about-us",
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
    children: [
      {
        id: "all-services",
        label: "All Services",
        href: "/services",
        icon: Grid2X2,
      },
      ...services.map((service) => ({
        id: service.slug,
        label: service.title,
        href: `/services/${service.slug}`,
        icon: service.icon,
      })),
    ],
  },
  {
    id: "industries",
    label: "Industries",
    href: "/industries",
  },

  {
    id: "careers",
    label: "Careers",
    href: "/careers",
  },
  {
    id: "blog",
    label: "Blogs",
    href: "/blogs",
  },
  {
    id: "contact",
    label: "Contact Us",
    href: "/contact-us",
  },
];