import { ArrowRight, Check, Mail, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { Allocation } from "@/components/data-display/Allocation";
import { Pillars, Profile } from "@/components/editorial/AboutSections";
import { Donut, Pyramid, Stats } from "@/components/editorial/BoardSections";
import { Performance } from "@/components/data-display/Performance";
import { Film } from "@/components/editorial/Film";
import { Office } from "@/components/editorial/Office";
import { art } from "@/components/ui/art";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Icon } from "@/components/ui/Icon";
import { cardEffect, mediaEffect } from "@/components/ui/media-effect";
import type { ArtKey, Item, Section } from "@/content/types";

import { ContactPreview } from "@/features/contact/ContactPreview";
import { ArticleList } from "@/features/insights/ArticleList";
import { whatsappUrl } from "@/content/company";
import { getCompany, getDataset, getPerformance } from "@/lib/content";

type Of<T extends Section["type"]> = Extract<Section, { type: T }>;

const columnsFor: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5",
};

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm">
          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Fill({ name, sizes, className = "" }: { name: ArtKey; sizes: string; className?: string }) {
  return <Image src={art[name].src} alt="" fill sizes={sizes} className={`object-cover ${className}`} style={{ objectPosition: art[name].position }} />;
}

function Split({ eyebrow, heading, body, link }: Of<"split">) {
  return (
    <div className="site-container section-pad grid gap-8 md:grid-cols-2 md:gap-0">
      <div data-reveal className="md:border-r md:border-divider md:pr-12">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h2 className="heading max-w-[30rem]">{heading}</h2>
      </div>
      <div data-reveal className="self-center md:pl-12">
        {body.map((p) => (
          <p key={p} className="mb-4 max-w-[34rem] last:mb-0">{p}</p>
        ))}
        {link && (
          <div className="mt-5">
            <ArrowLink {...link} />
          </div>
        )}
      </div>
    </div>
  );
}

function BandItem({ item }: { item: Item }) {
  const body = (
    <>
      {item.icon && <Icon name={item.icon} />}
      <h3 className="mt-4 text-xs font-semibold tracking-[0.1em] uppercase">{item.title}</h3>
      <p className="mt-2 text-sm text-white/85">{item.text}</p>
      {item.href && <ArrowRight aria-hidden="true" className="mt-4 size-4 transition-transform group-hover:translate-x-1" />}
    </>
  );
  return item.href ? (
    <Link href={item.href} className="group block h-full">{body}</Link>
  ) : (
    body
  );
}

function Band({ eyebrow, heading, art: image, items }: Of<"band">) {
  const list = (
    <ul data-stagger className={`grid divide-y divide-white/20 md:divide-y-0 ${heading ? "md:grid-cols-3" : columnsFor[items.length]}`}>
      {items.map((item) => (
        <li key={item.title} className="py-6 md:border-l md:border-white/20 md:px-6 md:py-1">
          <BandItem item={item} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="on-dark relative isolate overflow-clip bg-teal-950 text-white">
      {image && (
        <div {...mediaEffect(image)} className="absolute inset-y-0 left-0 -z-10 hidden w-[28%] overflow-clip lg:block">
          <Fill name={image} sizes="28vw" />
          <div className="absolute inset-0 bg-linear-to-l from-teal-950 to-transparent" />
        </div>
      )}
      <div className={`site-container section-pad ${image ? "lg:pl-[22%]" : ""}`}>
        {heading ? (
          <div className="grid gap-8 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:items-center">
            <div>
              {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
              <h2 className="text-2xl leading-snug font-light lg:text-[1.75rem]">{heading}</h2>
            </div>
            {list}
          </div>
        ) : (
          <>
            {eyebrow ? <h2 className="eyebrow mb-8">{eyebrow}</h2> : <h2 className="sr-only">Key points</h2>}
            {list}
          </>
        )}
      </div>
    </div>
  );
}

function Grid({ heading, items, variant }: Of<"grid">) {
  if (variant === "centred")
    return (
      <div className="site-container section-pad">
        <h2 className="sr-only">{heading ?? "Overview"}</h2>
        <ul data-stagger className={`grid gap-y-10 ${columnsFor[items.length]}`}>
          {items.map((item) => (
            <li key={item.title} className="flex flex-col items-center px-6 py-4 text-center md:border-l md:border-divider md:first:border-l-0">
              {item.icon && <Icon name={item.icon} className="size-11 text-teal-950" />}
              <h3 className="mt-6 text-xs font-semibold tracking-[0.12em] uppercase">{item.title}</h3>
              <p className="mt-3 max-w-[14rem] text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  return (
    <div className="site-container section-pad">
      {heading ? <h2 className="heading mb-10">{heading}</h2> : <h2 className="sr-only">Overview</h2>}
      <ul data-stagger className="grid border-t border-divider md:grid-cols-2">
        {items.map((item) => (
          <li key={item.title} className="border-b border-divider py-10 md:odd:border-r md:odd:pr-12 md:even:pl-12">
            {item.icon && <Icon name={item.icon} />}
            <h3 className="mt-5 text-sm font-semibold tracking-[0.14em] uppercase">{item.title}</h3>
            <p className="mt-3 max-w-[28rem] text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Card({ item, compact, effect, dark, index }: { item: Item; compact: boolean; effect: ReturnType<typeof cardEffect>; dark: boolean; index: number }) {
  if (item.art) {
    // Picture first, with nothing laid over it: the caption sits below on the page itself.
    const caption = (
      <div className="pt-4">
        <h3 className={compact ? "text-sm font-semibold tracking-[0.08em] uppercase" : "text-2xl font-light"}>{item.title}</h3>
        {item.text && <p className={`mt-2 text-sm ${dark ? "text-white/85" : "text-muted"}`}>{item.text}</p>}
        {item.href && <ArrowRight aria-hidden="true" className="mt-3 size-5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />}
      </div>
    );
    const marker = compact && (
      <p aria-hidden="true" className="mb-3 flex items-center text-xs font-semibold tracking-[0.14em] text-ember-deep tabular-nums">
        {String(index + 1).padStart(2, "0")}
        <span className="ml-3 h-px w-8 bg-ember-deep/60 transition-[width] duration-700 ease-(--ease-cinematic) group-hover:w-16" />
      </p>
    );
    const frame = (
      <div {...effect} className={`image-zoom relative overflow-clip rounded-sm ${compact ? "aspect-4/3 min-[26rem]:aspect-3/4" : "aspect-4/3"}`}>
        <Fill name={item.art} sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 45vw, 90vw" />
      </div>
    );
    const classes = `group block ${dark ? "on-dark text-white" : ""}`;
    return item.href ? (
      <Link href={item.href} className={classes}>{marker}{frame}{caption}</Link>
    ) : (
      <div className={classes}>{marker}{frame}{caption}</div>
    );
  }
  const body = (
    <>
      {item.icon && <Icon name={item.icon} className="mb-4 size-9" />}
      <h3 className={compact ? "text-sm font-semibold tracking-[0.08em] uppercase" : "text-2xl font-light"}>{item.title}</h3>
      {item.text && <p className="mt-2 text-sm text-white/90">{item.text}</p>}
      {item.href && <ArrowRight aria-hidden="true" className="mt-4 size-5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />}
    </>
  );
  const classes = `on-dark group relative isolate flex flex-col justify-end overflow-clip rounded-sm bg-teal-900 p-5 text-white ${compact ? "aspect-4/3 lg:aspect-[0.9]" : "min-h-80 h-full"}`;
  return item.href ? (
    <Link href={item.href} className={classes}>{body}</Link>
  ) : (
    <div className={classes}>{body}</div>
  );
}

function Cards({ eyebrow, heading, intro, link, items, columns, dark }: Of<"cards">) {
  const compact = Boolean(heading);
  const grid = (
    <ul data-stagger className={`grid gap-3 ${compact ? "grid-cols-1 min-[26rem]:grid-cols-2 lg:grid-cols-4" : columnsFor[columns ?? items.length]}`}>
      {items.map((item, i) => (
        <li key={item.title} className={compact ? "min-[26rem]:even:mt-10" : undefined}>
          <Card item={item} compact={compact} effect={cardEffect(i)} dark={Boolean(dark)} index={i} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={dark ? "bg-teal-950" : undefined}>
    <div className="site-container section-pad">
      {heading ? (
        <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] xl:items-center">
          <div data-reveal>
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            <h2 className="heading">{heading}</h2>
            {intro && <p className="mt-4 max-w-[30rem] text-sm">{intro}</p>}
            {link && (
              <div className="mt-5">
                <ArrowLink {...link} />
              </div>
            )}
          </div>
          {grid}
        </div>
      ) : (
        <>
          <h2 className="sr-only">In this section</h2>
          {grid}
        </>
      )}
    </div>
    </div>
  );
}

function Media({ art: image, heading, body, checks, link }: Of<"media">) {
  return (
    <div className="grid border-t border-divider md:grid-cols-2">
      <div {...mediaEffect(heading)} className="image-zoom relative min-h-64 overflow-clip">
        <Fill name={image} sizes="(min-width: 48rem) 50vw, 100vw" />
      </div>
      <div data-reveal className="section-pad px-(--gutter) md:px-12 lg:px-20">
        <h2 className="heading">{heading}</h2>
        {body?.map((p) => (
          <p key={p} className="mt-4 max-w-[32rem]">{p}</p>
        ))}
        {checks && <Checks items={checks} />}
        {link && (
          <div className="mt-6">
            <ArrowLink {...link} />
          </div>
        )}
      </div>
    </div>
  );
}

function Columns({ heading, body, asideHeading, checks, art: image }: Of<"columns">) {
  return (
    <div className="site-container section-pad grid gap-10 md:grid-cols-2 md:gap-0">
      <div data-reveal className="md:border-r md:border-divider md:pr-12">
        <h2 className="heading">{heading}</h2>
        {body.map((p) => (
          <p key={p} className="mt-4 max-w-[32rem]">{p}</p>
        ))}
        {image && (
          <div {...mediaEffect(heading + image)} className="image-zoom relative mt-8 aspect-[16/5] overflow-clip">
            <Fill name={image} sizes="(min-width: 48rem) 45vw, 90vw" />
          </div>
        )}
      </div>
      <div data-reveal className="md:pl-12">
        <h2 className="text-2xl font-light">{asideHeading}</h2>
        <Checks items={checks} />
      </div>
    </div>
  );
}

function Steps({ heading, items, variant }: Of<"steps">) {
  return (
    <div className="site-container section-pad">
      {heading ? <h2 className="heading mb-10">{heading}</h2> : <h2 className="sr-only">Process</h2>}
      <ol data-stagger className={`grid gap-y-8 border-t border-divider pt-8 ${columnsFor[items.length]}`}>
        {items.map((item, i) => (
          <li key={item.title} className="md:border-l md:border-divider md:px-5 md:first:border-l-0 md:first:pl-0">
            <span data-count aria-hidden="true" className={variant === "circles" ? "grid size-12 place-items-center rounded-full border border-accent text-sm font-semibold tabular-nums" : "inline-block border-b-2 border-accent text-xl font-light tabular-nums"}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-xs font-semibold tracking-[0.1em] uppercase">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Feature({ panels }: Of<"feature">) {
  return (
    <div className="grid lg:grid-cols-[3fr_2fr]">
      {panels.map((panel, i) => (
        <div key={panel.heading} {...(panel.art ? mediaEffect(panel.heading, i) : {})} className={`image-zoom relative isolate flex min-h-72 flex-col justify-center overflow-clip px-(--gutter) py-12 ${panel.art ? "on-dark text-white" : "bg-paper lg:px-16"}`}>
          {panel.art && (
            <>
              <Fill name={panel.art} sizes="(min-width: 64rem) 60vw, 100vw" className="-z-20" />
              <div className="hero-shade absolute inset-0 -z-10" />
            </>
          )}
          <div data-reveal>
          <p className="eyebrow">{panel.eyebrow}</p>
          <h2 className="heading mt-4 max-w-[28rem]">{panel.heading}</h2>
          {panel.body && <p className="mt-3 max-w-[28rem] text-sm">{panel.body}</p>}
          <div className="mt-5">
            <ArrowLink {...panel.link} />
          </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Legal({ headings }: Of<"legal">) {
  return (
    <div className="site-container section-pad grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-20">
      <nav aria-label="On this page">
        <h2 className="eyebrow mb-4">Contents</h2>
        <ol className="text-sm">
          {headings.map((heading, i) => (
            <li key={heading}>
              <a href={`#section-${i + 1}`} className="flex min-h-9 items-center hover:underline">{heading}</a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="max-w-[44rem]">
        <p className="border border-accent bg-white p-5 text-sm">
          <strong>Pending approved text.</strong> Giantfuse compliance has not yet supplied this document. The structure below is a layout for review and has no legal effect. Version and effective date: to be confirmed.
        </p>
        {headings.map((heading, i) => (
          <section key={heading} id={`section-${i + 1}`} className="border-b border-divider py-8">
            <h2 className="text-2xl font-light">
              {i + 1}. {heading}
            </h2>
            <p className="mt-3 text-sm text-muted">Awaiting approved wording.</p>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Full width, laid out like the office panel and map below it: details on the left, the form filling the right. */
function Contact() {
  const company = getCompany();
  const icon = { "aria-hidden": true, className: "size-4.5", strokeWidth: 1.5 } as const;
  const circle = "grid size-11 shrink-0 place-items-center rounded-full border border-white/30";
  const row = "flex items-center gap-4 transition-colors hover:text-accent-light";
  return (
    <div className="grid lg:grid-cols-[2fr_3fr]">
      <div className="on-dark section-pad bg-teal-950 px-(--gutter) text-white">
        <p className="eyebrow text-accent-light">Get in touch</p>
        <h2 className="heading mt-4">Speak to our team.</h2>
        <p className="mt-5 text-white/85">We will direct your enquiry to the right person.</p>
        {company && (
          <>
            <ul className="mt-8 space-y-4 text-sm">
              <li>
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className={row}>
                  <span className={circle}><Phone {...icon} /></span>
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className={`${row} break-all`}>
                  <span className={circle}><Mail {...icon} /></span>
                  {company.email}
                </a>
              </li>
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 flex min-h-12 max-w-[26rem] items-center justify-between gap-3 border border-ember px-5 text-xs font-semibold tracking-[0.12em] text-ember uppercase transition-colors hover:bg-ember hover:text-teal-975"
            >
              <span className="flex items-center gap-3">
                <MessageCircle aria-hidden="true" className="size-4.5 shrink-0" strokeWidth={1.5} />
                Chat on WhatsApp
              </span>
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </>
        )}
      </div>
      <div className="section-pad bg-white px-(--gutter) md:px-12 lg:px-20">
        <ContactPreview />
      </div>
    </div>
  );
}

export function RenderSection({ section }: { section: Section }) {
  switch (section.type) {
    case "split": return <Split {...section} />;
    case "band": return <Band {...section} />;
    case "grid": return <Grid {...section} />;
    case "stats": return <Stats items={section.items} />;
    case "profile": return <Profile {...section} />;
    case "pillars": return <Pillars {...section} />;
    case "pyramid": return <Pyramid items={section.items} />;
    case "donut": {
      const dataset = getDataset(section.datasetId);
      return dataset ? <Donut dataset={dataset} benefits={section.benefits} /> : null;
    }
    case "cards": return <Cards {...section} />;
    case "media": return <Media {...section} />;
    case "columns": return <Columns {...section} />;
    case "steps": return <Steps {...section} />;
    case "feature": return <Feature {...section} />;
    case "legal": return <Legal {...section} />;
    case "contact": return <Contact />;
    case "office": return <Office />;
    case "film": return <Film {...section} />;
    case "performance": {
      const dataset = getPerformance(section.datasetId);
      return dataset ? <Performance dataset={dataset} /> : null;
    }
    case "articles":
      return (
        <div className="site-container section-pad">
          <ArticleList category={section.category} />
        </div>
      );
    case "allocation": {
      const dataset = getDataset(section.datasetId);
      // No approval, no chart: the narrative stands alone (spec 05 J02).
      return dataset ? (
        <div className="border-t border-divider bg-white">
          <div className="site-container section-pad">
            <h2 className="sr-only">Allocation example</h2>
            <Allocation dataset={dataset} show={section.show} />
          </div>
        </div>
      ) : null;
    }
    case "notice":
      return (
        <div className="site-container py-8">
          <aside className="border-l-2 border-accent bg-white px-6 py-5">
            <h2 className="text-xs font-semibold tracking-[0.1em] uppercase">{section.label}</h2>
            {section.body.map((p) => (
              <p key={p} className="mt-2 max-w-[52rem] text-sm text-muted">{p}</p>
            ))}
          </aside>
        </div>
      );
    case "cta":
      if (section.tone === "light")
        return (
          <div className="border-t border-divider">
            <div data-reveal className="site-container grid items-center gap-6 py-12 md:grid-cols-2">
              <h2 className="max-w-[30rem] text-2xl leading-snug font-light md:border-r md:border-divider md:pr-12 lg:text-3xl">{section.heading}</h2>
              <div className="md:pl-12">
                <ArrowLink {...section.link} />
              </div>
            </div>
          </div>
        );
      return (
        <div className="on-dark border-t border-white/15 bg-teal-900 text-white">
          <div data-reveal className="site-container flex flex-col items-start gap-6 py-12 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-[34rem] text-2xl leading-snug font-light lg:text-3xl">{section.heading}</h2>
            <ArrowLink {...section.link} variant="button" />
          </div>
        </div>
      );
  }
}
