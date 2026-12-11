"use client";

/** No stack traces, messages or environment detail reach the visitor. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="on-dark min-h-dvh bg-teal-950 text-white">
      <div className="site-container py-24">
        <h1 className="display max-w-[36rem]">Something went wrong.</h1>
        <p className="mt-5">The page could not be displayed. Please try again.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={reset} className="button cursor-pointer">Try again</button>
          {/* A full reload is intentional after an error. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="button">Return home</a>
        </div>
      </div>
    </main>
  );
}
