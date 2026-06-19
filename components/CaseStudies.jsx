import Image from "next/image";
import { caseStudies } from "@/lib/siteData";

function CardShell({ url, children }) {
  const className =
    "glass group block overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-glow";
  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open case study site in a new tab"
        className={className}
      >
        {children}
      </a>
    );
  }
  return <article className={className}>{children}</article>;
}

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="intro">
          <span className="eyebrow">Case Studies</span>
          <h1>Success Stories</h1>
          <p>
            Deep dive into how we&apos;ve transformed businesses with innovative technology
            solutions
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {caseStudies.map((cs) => (
            <CardShell key={cs.title} url={cs.url}>
              <div className="relative h-56 overflow-hidden">
                {cs.image ? (
                  <Image
                    src={cs.image}
                    alt={cs.title}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-600 to-surface-900 p-8">
                    <Image
                      src={cs.logo}
                      alt={`${cs.title} logo`}
                      width={280}
                      height={150}
                      className="max-h-[65%] w-auto max-w-[70%] object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-0.5 text-sm font-medium text-white shadow-glow-sm">
                  {cs.tag}
                </span>
              </div>
              <div className="p-7">
                <small className="text-xs uppercase tracking-wider text-brand">{cs.small}</small>
                <h5 className="my-3 flex items-center gap-2 text-lg text-white">
                  {cs.title}
                  {cs.url && (
                    <i className="bx bx-link-external text-base text-brand opacity-0 transition group-hover:opacity-100" />
                  )}
                </h5>
                <p className="text-sm text-muted">{cs.text}</p>
              </div>
            </CardShell>
          ))}
        </div>
      </div>
    </section>
  );
}
