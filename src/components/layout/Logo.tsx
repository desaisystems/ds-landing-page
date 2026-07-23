import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  white?: boolean;
}

export default function Logo({ white = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label="Desai Systems"
    >
      <Image
        src={white ? "/images/logo/ds_logo_white_f.png" : "/images/logo/ds_nav_logof.png"}
        alt="Desai Systems Logo"
        width={100}
        height={100}
        priority
      />
    </Link>
  );
}