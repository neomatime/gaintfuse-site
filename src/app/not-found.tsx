import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { SiteShell } from "@/components/layout/SiteShell";
import { SITE_NAME } from "@/lib/metadata";

export const metadata: Metadata = { title: `Page not found | ${SITE_NAME}` };

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
