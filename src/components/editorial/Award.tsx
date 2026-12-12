import { Award as Laurel } from "lucide-react";

/** One award the firm has received, set out as a quiet plaque: the year, the award and who gave it. */
export function Award({ year, title, issuer, text, source }: { year: string; title: string; issuer: string; text: string; source: string }) {
  return (
    <div className="on-dark border-y border-ember/40 bg-teal-950 text-white">
      <div data-reveal className="site-container grid items-center gap-8 py-14 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-12">
        <span aria-hidden="true" className="grid size-24 place-items-center rounded-full border border-ember/60 outline-1 outline-offset-8 outline-white/15">
          <Laurel className="size-10 text-ember" strokeWidth={1} />
        </span>
        <div>
          <p className="eyebrow mb-4">Recognition</p>
          <h2 className="text-2xl leading-snug font-light lg:text-4xl">{title}</h2>
          <p className="mt-3 max-w-[38rem] text-white/80">{text}</p>
          <a href={source} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center border-b-2 border-ember text-xs font-semibold tracking-[0.09em] uppercase transition-colors hover:text-ember">
            View the winners list<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="md:border-l md:border-white/20 md:pl-12">
          <span className="block text-5xl leading-none font-extralight tracking-tight text-ember lg:text-6xl">{year}</span>
          <span className="mt-3 block text-xs tracking-[0.14em] text-white/70 uppercase">{issuer}</span>
        </p>
      </div>
    </div>
  );
}
