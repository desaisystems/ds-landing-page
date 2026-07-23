export type NavigationItem = {
  id: string;
  label: string;
  href: string;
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
    label: "About",
    href: "/about",
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
  },

  {
    id: "careers",
    label: "Careers",
    href: "/careers",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
  },
];