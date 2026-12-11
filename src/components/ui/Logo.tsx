import Image from "next/image";
import Link from "@/components/ui/SiteLink";

/** The supplied logo, resized only. Never redrawn; `inverted` renders the same artwork as a white silhouette on dark bars. */
export function Logo({ className = "w-40 sm:w-48 nav:w-40 2xl:w-52", priority = false, inverted = false }: { className?: string; priority?: boolean; inverted?: boolean }) {
  return (
    <Link href="/" className="block shrink-0">
      <Image
        src="/brand/logo-horizontal.png"
        alt="Giantfuse Capital Partners — Home"
        width={1082}
        height={196}
        sizes="13rem"
        priority={priority}
        className={`h-auto ${className}${inverted ? " brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
