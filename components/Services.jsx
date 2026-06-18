import Image from "next/image";
import { services } from "@/lib/siteData";

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="intro">
          <span className="eyebrow">Our Services</span>
          <h1>What We Offer</h1>
          <p>
            From point-of-sale systems to complex enterprise solutions, we deliver technology that
            drives growth and efficiency for your business
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="glass group relative overflow-hidden rounded-2xl p-8 text-center transition duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-glow"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand/10 blur-2xl transition group-hover:bg-brand/25" />
              <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-2xl border border-white/10 bg-brand/10">
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={56}
                  height={56}
                  className="h-14 w-14 object-contain"
                />
              </div>
              <h5 className="relative mb-3 mt-6 text-lg text-white">{service.title}</h5>
              <p className="relative text-sm text-muted">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
