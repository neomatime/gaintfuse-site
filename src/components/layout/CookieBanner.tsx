"use client";

import { Cookie } from "lucide-react";
import Link from "@/components/ui/SiteLink";
import { setConsent, useConsent } from "@/lib/consent";

/**
 * Cookie notice. It is honest about what this site does: no analytics or advertising cookies, only
 * the memory that the notice was read. The wording needs approval from Giantfuse compliance before
 * publication.
 */
export function CookieBanner() {
  const consent = useConsent();
  if (consent !== "none") return null;
  return (
    <section
      role="region"
      aria-label="Cookies and privacy"
      className="cookie-banner on-dark fixed inset-x-3 bottom-3 z-50 border border-white/15 bg-teal-975 p-5 text-white shadow-[0_24px_60px_-12px_rgb(0_0_0/0.6)] sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-[27rem] sm:p-6"
    >
      <div className="flex items-start gap-3">
        <Cookie aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ember" strokeWidth={1.5} />
        <div>
          <h2 className="text-[0.6875rem] font-semibold tracking-[0.14em] text-ember uppercase">Cookies and your privacy</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            This website does not use analytics or advertising cookies. It remembers this choice on your device only. The film on our Multi-Strategy page comes from YouTube, which is contacted only if you press play.
          </p>
          <p className="mt-2 text-sm">
            <Link href="/privacy-policy" className="underline underline-offset-4 transition-colors hover:text-accent-light">Privacy policy</Link>
          </p>
        </div>
      </div>
      <button type="button" onClick={() => setConsent("accepted")} className="mt-5 min-h-11 w-full bg-accent-light px-4 text-xs font-semibold tracking-[0.1em] text-teal-975 uppercase transition-colors hover:bg-ember">
        Got it
      </button>
    </section>
  );
}
