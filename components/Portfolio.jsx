"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { projects } from "@/lib/siteData";

function ProjectCard({ project }) {
  const inner = (
    <div className="relative z-[2] h-72 overflow-hidden rounded-2xl border border-white/10 sm:h-80">
      {project.image ? (
        <Image
          src={project.image}
          alt={project.title}
          width={800}
          height={600}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-600 to-surface-900 p-10">
          <Image
            src={project.logo}
            alt={`${project.title} logo`}
            width={320}
            height={180}
            className="max-h-[60%] w-auto max-w-[75%] object-contain transition duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-900 via-surface-900/30 to-transparent" />
      {project.url && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-surface-900/70 px-3 py-1 text-xs font-semibold text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
          Visit site <i className="bx bx-link-external" />
        </span>
      )}
      <div className="absolute bottom-0 left-0 p-6">
        <h2 className="text-2xl text-white">{project.title}</h2>
        <h6 className="font-normal text-white/90 before:mr-2.5 before:inline-block before:h-0.5 before:w-7 before:bg-brand before:align-middle before:content-['']">
          {project.subtitle}
        </h6>
      </div>
    </div>
  );

  if (project.url) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} in a new tab`}
        className="group block transition duration-300 hover:-translate-y-1 hover:shadow-glow"
      >
        {inner}
      </a>
    );
  }
  return <div className="group block">{inner}</div>;
}

export default function Portfolio() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState([]);

  const scrollTo = useCallback((i) => emblaApi && emblaApi.scrollTo(i), [emblaApi]);
  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    <section id="portfolio" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="intro">
          <span className="eyebrow">Portfolio</span>
          <h1>Featured Projects</h1>
          <p>
            Real solutions delivered for real businesses. From AI-powered platforms to enterprise
            management systems, see how we&apos;ve helped our clients succeed
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {projects.map((project) => (
              <div className="min-w-0 flex-[0_0_85%] px-2 sm:flex-[0_0_60%] lg:flex-[0_0_46%]" key={project.title}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        {/* Slide arrows */}
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Previous project"
          className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-surface-900/70 text-white backdrop-blur transition hover:border-brand hover:bg-brand sm:left-4 sm:h-12 sm:w-12"
        >
          <i className="bx bx-chevron-left text-2xl" />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next project"
          className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-surface-900/70 text-white backdrop-blur transition hover:border-brand hover:bg-brand sm:right-4 sm:h-12 sm:w-12"
        >
          <i className="bx bx-chevron-right text-2xl" />
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {snaps.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={`h-2.5 rounded-full transition-all ${
              selected === i ? "w-7 bg-brand" : "w-2.5 bg-white/25"
            }`}
          />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/projects" className="btn btn-outline-light">
          Explore All Projects <i className="bx bx-right-arrow-alt ml-2 text-lg" />
        </Link>
      </div>
    </section>
  );
}
