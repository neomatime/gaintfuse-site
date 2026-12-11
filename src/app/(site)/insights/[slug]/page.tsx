import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProvisionalNote } from "@/components/editorial/ContentPage";
import { Hero } from "@/components/editorial/Hero";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ArticleList, categoryLabels, formatDate } from "@/features/insights/ArticleList";
import { getArticle, getArticles } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  return article ? buildMetadata(`/insights/${article.slug}`, article.title, article.excerpt) : {};
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <Hero
        hero={{ eyebrow: categoryLabels[article.category], heading: article.title, intro: article.excerpt, art: article.art }}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: categoryLabels[article.category], href: `/insights/${article.category}` },
          { label: article.title },
        ]}
      />
      <ProvisionalNote />
      <article className="site-container section-pad">
        <div className="mx-auto max-w-[42rem]">
          <p className="border-b border-divider pb-4 text-sm text-muted">
            {article.publishedAt ? `Published ${formatDate(article.publishedAt)}` : "Draft. Publication date and author to be confirmed."}
            {article.author && ` · ${article.author}`}
          </p>
          {article.body.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-2xl font-light">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed">{p}</p>
              ))}
            </section>
          ))}
          <p className="mt-12 border-l-2 border-accent pl-4 text-sm text-muted">
            General information only. Not advice, a forecast or an offer.
          </p>
          <div className="mt-8">
            <ArrowLink href="/contact" label="Discuss with us" />
          </div>
        </div>
      </article>
      <div className="border-t border-divider">
        <div className="site-container section-pad">
          <ArticleList category={article.category} exclude={article.slug} heading="Related" />
        </div>
      </div>
    </>
  );
}
