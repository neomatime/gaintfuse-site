import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";
import { directionsUrl } from "@/content/company";
import type { Link as NavLink } from "@/content/types";
import { getCompany, getNavigation } from "@/lib/content";

function Column({ title, links }: { title: string; links: NavLink[] }) {
  if (links.length === 0) return null;
  return (
    <nav aria-label={title}>
      <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">{title}</h2>
      <ul className="mt-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-accent-light">
              <span className="link-underline">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const nav = getNavigation();
  const company = getCompany();
  const sectionLinks = nav.sections.map((s) => ({ label: s.label, href: s.href }));
  const strategies = nav.sections.find((s) => s.id === "strategies")?.links.slice(1) ?? [];
  const contactLink = "transition-colors hover:text-accent-light";

  return (
    <footer className="on-dark overflow-hidden bg-teal-950 text-white">
      <div className="site-container pt-16 pb-10">
        <div data-stagger className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-10">
          <div>
            <Link href="/" className="block w-fit">
              {/* Transparent artwork, reversed to white: no approved reversed master has been supplied. */}
              <Image src="/brand/logo-horizontal.png" alt="Giantfuse Capital Partners — Home" width={1082} height={196} sizes="13rem" className="h-auto w-52 brightness-0 invert" />
            </Link>
            {company && (
              <>
                <p className="mt-5 max-w-[22rem] text-sm text-white/75">{company.summary}</p>
                <div className="mt-6">
                  <SocialLinks linkedin={company.linkedin} instagram={company.instagram} preview={!siteConfig.production} />
                </div>
              </>
            )}
          </div>
          <Column title="Quick links" links={nav.contact ? [...sectionLinks.filter((l) => l.href !== "/strategies"), { label: "Contact", href: "/contact" }] : sectionLinks} />
          <Column title="Our strategies" links={strategies} />
          {company && (
            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase">Contact</h2>
              <address className="mt-4 space-y-4 text-sm text-white/75 not-italic">
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={`block ${contactLink}`}>
                  {company.address.map((line) => (
                    <span key={line} className="block leading-7">{line}</span>
                  ))}
                  <span className="sr-only">Get directions (opens in a new tab)</span>
                </a>
                <p>
                  <a href={`tel:${company.phone.replace(/\s/g, "")}`} className={`flex min-h-8 items-center ${contactLink}`}>{company.phone}</a>
                  <a href={`mailto:${company.email}`} className={`flex min-h-8 items-center break-all ${contactLink}`}>{company.email}</a>
                </p>
              </address>
            </div>
          )}
        </div>

        <div data-reveal className="wordmark mt-16" aria-hidden="true" />

        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-white/70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {company?.legalName ?? "Giantfuse Capital Partners"}. All rights reserved.</p>
          {nav.legal.length > 0 && (
            <nav aria-label="Legal">
              <ul className="flex flex-wrap gap-x-8">
                {nav.legal.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex min-h-11 items-center transition-colors hover:text-accent-light">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        <p className="mt-4 text-xs text-white/60">
          Information on this website is general and is not an offer or financial advice. Investments can lose value.
          {!siteConfig.production && " Internal review draft: content, figures, imagery and disclosures are not approved for publication."}
        </p>
      </div>
    </footer>
  );
}
