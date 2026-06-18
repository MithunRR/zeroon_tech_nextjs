"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { reviews } from "@/lib/siteData";

function Stars({ count, half }) {
  return (
    <div className="flex justify-center gap-1 text-brand">
      {Array.from({ length: count }).map((_, i) => (
        <i className="bx bxs-star" key={`f-${i}`} />
      ))}
      {half && <i className="bx bxs-star-half" />}
    </div>
  );
}

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState([]);

  const scrollTo = useCallback((i) => emblaApi && emblaApi.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    <section id="reviews" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="intro">
          <span className="eyebrow">Testimonials</span>
          <h1>What Our Clients Say</h1>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {reviews.map((review) => (
              <div className="min-w-0 flex-[0_0_100%] px-3" key={review.name}>
                <div className="glass relative mx-auto max-w-review overflow-hidden rounded-3xl p-8 text-center sm:p-12">
                  <i className="bx bxs-quote-alt-left pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[140px] text-brand opacity-10" />
                  <div className="relative z-[2]">
                    <Image
                      src={review.image}
                      alt={review.name}
                      width={80}
                      height={80}
                      className="mx-auto h-20 w-20 rounded-full border-2 border-brand/40 object-cover shadow-glow-sm"
                    />
                    <h5 className="mb-1 mt-4 text-white">{review.name}</h5>
                    <small className="text-brand">{review.location}</small>
                    <h3 className="my-6 text-lg font-normal leading-[1.7] text-white/90 sm:text-[22px]">
                      {review.text}
                    </h3>
                    <Stars count={review.stars} half={review.halfStar} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {snaps.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to review ${i + 1}`}
              onClick={() => scrollTo(i)}
              className={`h-2.5 rounded-full transition-all ${
                selected === i ? "w-7 bg-brand" : "w-2.5 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
