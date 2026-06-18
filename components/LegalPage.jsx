import Link from "next/link";

// Presentational shell for the Privacy / Terms / Disclaimer pages.
// `children` are styled via the scoped selectors below so each page
// can just write semantic <h2>/<p>/<ul> without per-element classes.
export default function LegalPage({ title, intro, updated, children }) {
  return (
    <article className="relative">
      {/* Header */}
      <header className="border-b border-white/10 py-16 sm:py-20">
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <span className="mb-4 inline-block rounded-full border border-brand/30 bg-brand/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl">{title}</h1>
          {intro && <p className="mx-auto mt-4 max-w-2xl text-muted">{intro}</p>}
          {updated && (
            <p className="mt-3 text-sm text-white/40">Last updated: {updated}</p>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-4 py-14">
        <div
          className="space-y-5 text-muted
            [&_a]:text-brand [&_a]:underline hover:[&_a]:text-brand-light
            [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:text-white sm:[&_h2]:text-2xl
            [&_h2:first-child]:mt-0
            [&_li]:marker:text-brand
            [&_p]:leading-[1.8]
            [&_strong]:text-white
            [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
        >
          {children}
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand transition hover:gap-3"
          >
            <i className="bx bx-left-arrow-alt text-lg" /> Back to home
          </Link>
        </div>
      </div>
    </article>
  );
}
