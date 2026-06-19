import Link from "next/link";
import { social, footerLinks, navLinks, contact } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/10 bg-surface-900/80">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px border-glow" />
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h4 className="text-2xl font-bold text-white">
              <span className="text-brand">Zero</span>On Tech<span className="text-brand">.</span>
            </h4>
            <p className="mt-3 max-w-md text-sm text-muted">
              Empowering businesses with innovative software solutions. From cloud-based POS systems
              to custom enterprise applications, we build technology that drives growth.
            </p>
            <div className="mt-5 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-lg text-white/80 transition hover:border-brand hover:bg-brand hover:text-white"
                >
                  <i className={`bx ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h6 className="mb-4 text-sm uppercase tracking-wider text-white">Explore</h6>
            <ul className="flex flex-col gap-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted transition hover:text-brand">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + contact */}
          <div>
            <h6 className="mb-4 text-sm uppercase tracking-wider text-white">Company</h6>
            <ul className="flex flex-col gap-2 text-sm">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted transition hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-muted transition hover:text-brand"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center">
        <p className="mb-0 text-sm text-muted">
          Copyright &copy; 2025 ZeroOn Tech. All rights Reserved
        </p>
      </div>
    </footer>
  );
}
