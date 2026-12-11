import Link from "@/components/ui/SiteLink";

export function NotFoundContent() {
  return (
    <div className="on-dark bg-teal-950 text-white">
      <div className="site-container py-24 lg:py-36">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-5 max-w-[36rem]">We could not find that page.</h1>
        <p className="mt-5 max-w-[30rem] text-white/90">It may have moved or been withdrawn, or the address may be incorrect.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/" className="button">Return home</Link>
          <Link href="/search" className="button">Search the website</Link>
        </div>
      </div>
    </div>
  );
}
