import { ArrowRight } from "lucide-react";
import Link from "@/components/ui/SiteLink";

type Props = { href: string; label: string; variant?: "underline" | "button"; className?: string };

export function ArrowLink({ href, label, variant = "underline", className = "" }: Props) {
  return (
    <Link href={href} className={`${variant === "button" ? "button" : "arrow-link"} ${className}`}>
      {label}
      <ArrowRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
    </Link>
  );
}
