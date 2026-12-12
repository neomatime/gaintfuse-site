import { ArrowRight } from "lucide-react";
import Link from "@/components/ui/SiteLink";
import { siteConfig } from "@/config/site";

/**
 * This website never authenticates anyone and has no sign-in, registration or recovery form. Either it
 * links to the client's verified provider (src/config/site.ts allowlist), where the investor signs in on
 * the provider's own pages, or it says access is not yet available.
 */
export function AccessPanel({ mode }: { mode: "sign-in" | "recovery" }) {
  const signIn = mode === "sign-in";
  const url = signIn ? siteConfig.investorAccessUrl : siteConfig.investorRecoveryUrl;
  const link = "arrow-link";

  return (
    <div data-reveal className={`contact-card mx-auto grid overflow-hidden rounded-sm bg-white ${url ? "max-w-[64rem] lg:grid-cols-[2fr_3fr]" : "max-w-[36rem]"}`}>
      <div className="on-dark flex flex-col justify-between gap-8 bg-teal-950 p-7 text-white sm:p-9">
        <div>
          <p className="eyebrow text-accent-light">Investor access</p>
          <h2 className="mt-4 text-3xl leading-tight font-light">{url ? "Continue to our investor provider." : "Online access is not yet available."}</h2>
          <p className="mt-3 text-sm text-white/75">
            {url
              ? `You will leave this website for ${new URL(url).hostname}.`
              : "The official investor service has not yet been confirmed. This website does not ask for, receive or store passwords."}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/contact" className={link}>
            Contact us <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href={signIn ? "/investor-access/reset-password" : "/investor-access"} className={link}>
            {signIn ? "Password help" : "Back to investor access"} <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>

      {url && (
        <div className="flex items-center p-7 sm:p-9">
          <a href={url} rel="noopener noreferrer" className="button button-dark">
            {signIn ? "Official investor access" : "Official password recovery"} <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      )}
    </div>
  );
}
