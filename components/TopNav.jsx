import { contact, social } from "@/lib/siteData";

export default function TopNav() {
  return (
    <div id="home" className="border-b border-white/5 bg-surface-900/80 py-2 text-sm backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-muted">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-brand"
            >
              <i className="bx bxs-envelope text-brand" /> {contact.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <i className="bx bxs-phone-call text-brand" /> {contact.phone}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-brand hover:bg-brand hover:text-white"
              >
                <i className={`bx ${s.icon}`} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
