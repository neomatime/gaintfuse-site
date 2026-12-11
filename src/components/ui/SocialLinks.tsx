const paths = {
  LinkedIn: <path fill="currentColor" d="M5.4 8.7H2.5V21h2.9V8.7ZM4 3a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 0 0 4 3Zm17.5 11.2c0-3.3-1.8-5.8-4.9-5.8-1.5 0-2.8.8-3.4 1.9V8.7h-2.9V21h2.9v-6.4c0-1.7.8-3.5 2.6-3.5s2.7 1.6 2.7 3.6V21h3v-6.8Z" />,
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </g>
  ),
};

const circle = "grid size-11 place-items-center rounded-full border border-white/30";

function Glyph({ name }: { name: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4.5" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

/** A profile without a supplied address is shown as pending in review and omitted in production. */
export function SocialLinks({ linkedin, instagram, preview }: { linkedin: string | null; instagram: string | null; preview: boolean }) {
  const profiles = [
    { name: "LinkedIn" as const, href: linkedin },
    { name: "Instagram" as const, href: instagram },
  ].filter((p) => p.href || preview);
  return (
    <ul className="flex gap-3">
      {profiles.map(({ name, href }) => (
        <li key={name}>
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Giantfuse on ${name} (opens in a new tab)`} className={`${circle} transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-light hover:bg-accent-light hover:text-teal-950`}>
              <Glyph name={name} />
            </a>
          ) : (
            <span role="img" aria-label={`${name} profile link to be confirmed`} title={`${name} profile link to be confirmed`} className={`${circle} border-dashed text-white/60`}>
              <Glyph name={name} />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
