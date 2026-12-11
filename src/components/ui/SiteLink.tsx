import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * next/link without viewport prefetching. Every visible link would otherwise fetch its page in the
 * background on load (18 extra requests on the home page); links still load on click, and the
 * browser can prefetch on hover where it wants to.
 */
export default function SiteLink({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
