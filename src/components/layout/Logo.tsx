import Image from "next/image";
import Link from "next/link";
import { siteCopy } from "@/data/content/shared";
import { siteAssets } from "@/data/assets";


interface LogoProps {
  white?: boolean;
}

export default function Logo({ white = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label={siteCopy["components_layout_Logo"]["attribute_001"]}
    >
      {white ? (
        <Image
          src={siteAssets.brand.whiteLogo}
          alt={siteCopy["components_layout_Logo"]["attribute_002"]}
          width={100}
          height={100}
          priority
        />
      ) : (
        <>
          <Image
            src={siteAssets.brand.navigationLogo}
            alt={siteCopy["components_layout_Logo"]["attribute_003"]}
            width={100}
            height={100}
            priority
            className="logo-light"
          />
          <Image
            src={siteAssets.brand.whiteLogo}
            alt={siteCopy["components_layout_Logo"]["attribute_004"]}
            width={100}
            height={100}
            priority
            className="logo-dark"
          />
        </>
      )}
    </Link>
  );
}