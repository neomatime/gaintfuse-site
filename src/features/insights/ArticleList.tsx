import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { art } from "@/components/ui/art";
import { mediaEffect } from "@/components/ui/media-effect";
import type { ArticleCategory } from "@/content/types";
import { getArticles } from "@/lib/content";

export const categoryLabels: Record<ArticleCategory, string> = {
  "investment-thinking": "Investment Thinking",
  "esg-sustainability": "ESG & Sustainability",
};

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-ZA", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));

export function ArticleList({ category, exclude, heading }: { category?: ArticleCategory; exclude?: string; heading?: string }) {
  const items = getArticles(category).filter((a) => a.slug !== exclude);
  return (
    <>
      <h2 className="heading mb-10">{heading ?? "Research library"}</h2>
      {items.length === 0 ? (
        <p className="border-y border-divider py-8 text-muted">There are no published articles in this category yet.</p>
      ) : (
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((article, i) => (
            <li key={article.slug}>
              <article className="image-zoom group relative">
                <div {...mediaEffect(items[0].slug, i)} className="relative aspect-3/2 overflow-clip bg-teal-900">
                  <Image src={art[article.art].src} alt="" fill sizes="(min-width: 64rem) 28vw, (min-width: 40rem) 45vw, 90vw" className="object-cover" />
                </div>
                <p className="mt-4 text-xs font-semibold tracking-[0.08em] text-muted uppercase">
                  {categoryLabels[article.category]} · {article.publishedAt ? formatDate(article.publishedAt) : "Draft, undated"}
                </p>
                <h3 className="mt-2 text-xl leading-snug">
                  <Link href={`/insights/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-muted">{article.excerpt}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
