import { ArrowRight, Lock } from "lucide-react";
import { Suspense } from "react";
import Link from "@/components/ui/SiteLink";
import { siteConfig } from "@/config/site";
import { AccessPreview } from "./AccessPreview";

/**
 * This website never authenticates anyone. Either it links to the client's verified provider
 * (src/config/site.ts allowlist) or it says access is unavailable. The fields are a disabled
 * design preview and are left out of production builds. Same card design as the contact page.
 */
export function AccessPanel({ mode }: { mode: "sign-in" | "recovery" }) {
  const signIn = mode === "sign-in";
  const url = signIn ? siteConfig.investorAccessUrl : siteConfig.investorRecoveryUrl;
  const labels = signIn ? ["Email address", "Password"] : ["Email address"];
  const preview = !url && !siteConfig.production;
  const link = "arrow-link";

  return (
    <div data-reveal className={`contact-card mx-auto grid overflow-hidden rounded-sm bg-white ${preview || url ? "max-w-[64rem] lg:grid-cols-[2fr_3fr]" : "max-w-[36rem]"}`}>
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
            {signIn ? "Password help" : "Back to sign in"} <ArrowRight aria-hidden="true" className="size-4" />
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

      {preview && signIn && (
        <Suspense fallback={null}>
          <AccessPreview />
        </Suspense>
      )}

      {preview && !signIn && (
        <fieldset disabled aria-labelledby="access-heading" className="min-w-0 p-7 sm:p-9">
          <h2 id="access-heading" className="text-2xl font-light">{signIn ? "Sign in" : "Reset your password"}</h2>
          <div className="mt-4 space-y-3">
            {labels.map((label, i) => (
              <div key={label} className="field">
                <input id={`access-${i}`} type="text" disabled placeholder=" " autoComplete="off" />
                <label htmlFor={`access-${i}`}>{label}</label>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex max-w-[18rem] items-start gap-2 text-xs text-muted">
              <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              <span>
                <strong className="text-ink">Design preview, not functional.</strong> No details can be entered.
              </span>
            </p>
            <button type="button" disabled className="button button-dark shrink-0 cursor-not-allowed opacity-50">
              {signIn ? "Sign in" : "Send instructions"} <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </fieldset>
      )}
    </div>
  );
}
