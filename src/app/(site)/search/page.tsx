import { Search } from "lucide-react";
import Form from "next/form";
import Link from "@/components/ui/SiteLink";
import { notFound } from "next/navigation";
import { ProvisionalNote } from "@/components/editorial/ContentPage";
import { Hero } from "@/components/editorial/Hero";
import { Select } from "@/components/ui/Select";
import { buildSearchIndex } from "@/features/search/index-builder";
import { getPage } from "@/lib/content";
import { MAX_QUERY, normaliseQuery, search } from "@/lib/content/search";
import { pageMetadata } from "@/lib/metadata";

type Props = { searchParams: Promise<{ q?: string | string[]; category?: string | string[] }> };

export const generateMetadata = () => pageMetadata("/search");

/** Server-rendered GET search: no index is shipped to the browser, and queries are not logged or tracked. */
export default async function SearchPage({ searchParams }: Props) {
  const page = getPage("/search");
  if (!page) notFound();

  const params = await searchParams;
  const index = buildSearchIndex();
  const categories = [...new Set(index.map((e) => e.category))];
  const query = normaliseQuery(params.q);
  const category = categories.find((c) => c === params.category);
  const results = search(index, query, category);

  return (
    <>
      <Hero hero={page.hero} crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <ProvisionalNote />
      <div className="site-container section-pad">
        <Form action="/search" role="search" className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex-1 text-sm font-semibold">
            Search terms
            <input key={query} type="search" name="q" defaultValue={query} maxLength={MAX_QUERY} className="mt-2 block min-h-12 w-full rounded-sm border border-muted bg-white px-4 text-base font-normal" />
          </label>
          <div className="sm:w-64">
            <Select key={category ?? "all"} id="search-section" name="category" label="Section" defaultValue={category ?? ""} options={[{ value: "", label: "All sections" }, ...categories.map((c) => ({ value: c, label: c }))]} />
          </div>
          <button type="submit" className="button cursor-pointer justify-center border-teal-950 bg-teal-950 text-white">
            Search <Search aria-hidden="true" className="size-4" />
          </button>
        </Form>

        <div className="mt-10">
          {!query ? (
            <p className="text-muted">Enter a word or phrase, such as “allocation”, “commodities” or “net zero”.</p>
          ) : (
            <>
              <h2 className="text-xl font-light">
                {results.length === 0 ? "No results" : `${results.length} result${results.length === 1 ? "" : "s"}`} for “{query}”
              </h2>
              {results.length === 0 && <p className="mt-3 text-muted">Try fewer or different words, or choose all sections.</p>}
              <ul className="mt-6 border-t border-divider">
                {results.map((result) => (
                  <li key={result.route} className="border-b border-divider py-5">
                    <p className="text-xs font-semibold tracking-[0.08em] text-muted uppercase">{result.category}</p>
                    <h3 className="mt-1 text-lg">
                      <Link href={result.route} className="underline decoration-accent underline-offset-4">{result.title}</Link>
                    </h3>
                    <p className="mt-1 max-w-[46rem] text-sm text-muted">{result.summary}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6">
                <Link href="/search" className="arrow-link">Reset search</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
