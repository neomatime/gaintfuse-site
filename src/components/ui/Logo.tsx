import Image from "next/image";
import Link from "next/link";

/** The supplied logo, resized only. Never recoloured or redrawn. */
export function Logo({ className = "w-40 sm:w-48 nav:w-40 2xl:w-52", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" className="block shrink-0">
      <Image
        src="/brand/logo-horizontal.png"
        alt="Giantfuse Capital Partners — Home"
        width={1082}
        height={196}
        sizes="13rem"
        priority={priority}
        className={`h-auto ${className}`}
      />
    </Link>
  );
}
