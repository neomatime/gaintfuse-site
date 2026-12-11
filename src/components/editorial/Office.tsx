import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { directionsUrl, mapEmbedUrl } from "@/content/company";
import { getCompany } from "@/lib/content";

function Row({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30">{icon}</span>
      <span className="min-w-0 break-words">{children}</span>
    </li>
  );
}

const icon = { "aria-hidden": true, className: "size-4.5", strokeWidth: 1.5 } as const;
const link = "transition-colors hover:text-accent-light";

/** Office panel beside an embedded map. The map is Google's, lazy-loaded and sandboxed. */
export function Office() {
  const company = getCompany();
  if (!company) return null;
  return (
    <div className="grid lg:grid-cols-[2fr_3fr]">
      <div className="on-dark section-pad bg-teal-950 px-(--gutter) text-white">
        <div data-reveal>
          <p className="eyebrow text-accent-light">Our office</p>
          <h2 className="heading mt-4">{company.city}</h2>
          <address className="mt-5 text-white/85 not-italic">
            {company.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <ul data-stagger className="mt-8 space-y-4 text-sm">
            <Row icon={<Phone {...icon} />}>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className={link}>{company.phone}</a>
            </Row>
            <Row icon={<Mail {...icon} />}>
              <a href={`mailto:${company.email}`} className={link}>{company.email}</a>
            </Row>
            <Row icon={<Clock {...icon} />}>
              {company.hours.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </Row>
            <Row icon={<MapPin {...icon} />}>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                Get directions<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Row>
          </ul>
          <a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="arrow-link mt-8">
            Follow us on LinkedIn <ArrowRight aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
      <iframe
        title={`Map showing ${company.address.join(", ")}`}
        src={mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        className="map-frame h-full min-h-96 w-full border-0 bg-divider"
      />
    </div>
  );
}
