"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { heroSlides } from "@/lib/siteData";

export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 7000, stopOnInteraction: false }),
  ]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {heroSlides.map((slide, i) => (
            <div className="relative min-w-0 flex-[0_0_100%]" key={i}>
              <div
                className="relative flex min-h-[88vh] items-center justify-center bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(4,15,24,0.78), rgba(4,15,24,0.92)), url(${slide.image})`,
                }}
              >
                {/* Ambient glow orbs */}
                <div className="pointer-events-none absolute -top-10 left-1/4 h-72 w-72 rounded-full bg-brand/20 blur-3xl animate-pulse-glow" />
                <div className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-surface-600/40 blur-3xl" />

                <div className="relative mx-auto w-full max-w-6xl px-4">
                  <div
                    className={
                      slide.align === "center"
                        ? "mx-auto max-w-3xl text-center"
                        : "max-w-3xl text-left lg:ml-[6%]"
                    }
                  >
                    <span className="mb-5 inline-block rounded-full border border-brand/30 bg-brand/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                      {slide.eyebrow}
                    </span>
                    <h1 className="mb-6 text-4xl font-bold uppercase leading-[1.1] sm:text-5xl lg:text-7xl">
                      <span className="text-gradient">{slide.title[0]}</span>
                      <br />
                      <span className="text-white">{slide.title[1]}</span>
                    </h1>
                    <div
                      className={`flex flex-wrap gap-4 ${
                        slide.align === "center" ? "justify-center" : "justify-start"
                      }`}
                    >
                      <a href={slide.primary.href} className="btn btn-brand">
                        {slide.primary.label}
                      </a>
                      <a href={slide.secondary.href} className="btn btn-outline-light">
                        {slide.secondary.label}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nav arrows — md and up */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-white backdrop-blur transition hover:border-brand hover:bg-brand md:grid"
      >
        <i className="bx bx-chevron-left text-2xl" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold text-white backdrop-blur transition hover:border-brand hover:bg-brand md:grid"
      >
        <i className="bx bx-chevron-right text-2xl" />
      </button>
    </div>
  );
}
