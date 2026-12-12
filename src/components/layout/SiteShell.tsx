import { ArrowRight, Globe } from "lucide-react";
import Link from "@/components/ui/SiteLink";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ChatAssistant } from "@/components/layout/ChatAssistant";
import { ScrollButton } from "@/components/layout/ScrollButton";
import { AnnouncementTicker } from "@/components/layout/AnnouncementTicker";
import { PageTransition, ScrollReveal } from "@/components/motion/PageMotion";
import { Header } from "@/components/navigation/Header";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/content/company";
import { getCompany, getNavigation } from "@/lib/content";

/** The chat assistant is built but switched off for now; set to true to show it again. */
const SHOW_ASSISTANT: boolean = false;

export function SiteShell({ children }: { children: ReactNode }) {
  const nav = getNavigation();
  const company = getCompany();
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-50 bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Skip to main content
      </a>

      {/* Announcement bar and navigation stay pinned together while the page scrolls. */}
      <div className="site-header sticky top-0 z-30">
        <div className="on-dark bg-teal-975 text-white">
          <div className="mx-auto flex min-h-10 max-w-(--container-max) items-center justify-between gap-4 px-5 text-xs nav:px-10 2xl:px-14">
            {nav.announcement ? (
              <Link href="/investment-approach" className="ticker-fixed min-h-10 items-center gap-3 md:shrink-0">
                {nav.announcement}
                <ArrowRight aria-hidden="true" className="hidden size-3.5 shrink-0 sm:block" />
              </Link>
            ) : (
              <span />
            )}
            <AnnouncementTicker items={nav.announcement ? [{ text: nav.announcement, href: "/investment-approach", mobileOnly: true }, ...nav.ticker] : nav.ticker} />
            <div className="flex shrink-0 items-center gap-5">
              {/* A label, not a picker: the website has one region. */}
              <p className="hidden min-h-10 items-center gap-2 border-r border-white/30 pr-5 text-[0.8125rem] text-white/85 md:flex">
                <Globe aria-hidden="true" className="size-4" strokeWidth={1.5} />
                South Africa
              </p>
              {nav.contact && (
                <Link href="/contact" className="flex min-h-10 items-center text-[0.6875rem] font-semibold tracking-[0.08em] text-ember uppercase transition-colors hover:text-white">
                  Contact us
                </Link>
              )}
              {siteConfig.investorAccessUrl && (
                <a href={siteConfig.investorAccessUrl} rel="noopener noreferrer" className="hidden min-h-10 items-center border-l border-white/30 pl-5 text-[0.6875rem] font-semibold tracking-[0.08em] uppercase md:flex">
                  Investor access
                </a>
              )}
            </div>
          </div>
        </div>

        <Header logo={<Logo priority inverted />} sections={nav.sections} contact={nav.contact} accessUrl={siteConfig.investorAccessUrl} search={nav.search} />
      </div>

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <PageTransition>{children}</PageTransition>
      </main>

      <Footer />
      {SHOW_ASSISTANT && company && (
        <ChatAssistant
          context={{
          summary: company.summary,
          address: company.address,
          hours: company.hours,
          phone: company.phone,
          email: company.email,
          whatsappUrl,
          investorAccess: siteConfig.investorAccessUrl !== null,
          }}
        />
      )}
      <ScrollButton />
      <CookieBanner />
      <ScrollReveal />
    </div>
  );
}
