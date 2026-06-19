"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/siteData";
import ContactModal from "./ContactModal";

const idOf = (href) => href.replace("/#", "").replace("#", "");

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Scrollspy — only matches when the sections exist (home page)
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(idOf(l.href)))
      .filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-[1000] border-b border-white/10 bg-surface-900/70 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between py-3">
            <a href="/#home" className="text-[28px] font-bold text-white">
              <span className="text-brand">Zero</span>On Tech
              <span className="text-brand">.</span>
            </a>

            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white lg:hidden"
            >
              <i className={`bx text-2xl ${menuOpen ? "bx-x" : "bx-menu"}`} />
            </button>

            {/* Desktop menu */}
            <div className="hidden items-center lg:flex">
              <ul className="flex items-center gap-7">
                {navLinks.map((link) => {
                  const id = idOf(link.href);
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className={`text-sm font-medium transition hover:text-brand ${
                          active === id ? "text-brand" : "text-white/85"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="btn btn-brand ml-7"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="pb-4 lg:hidden">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const id = idOf(link.href);
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`block rounded-lg px-3 py-2 font-medium transition hover:bg-white/5 hover:text-brand ${
                          active === id ? "text-brand" : "text-white/85"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setModalOpen(true);
                    }}
                    className="btn btn-brand mt-2 w-full"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
