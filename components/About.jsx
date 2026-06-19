import Image from "next/image";
import { aboutItems } from "@/lib/siteData";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            {aboutItems.map((item) => (
              <div
                key={item.title}
                className="glass group flex items-center gap-5 rounded-2xl p-5 transition hover:border-brand/40 hover:shadow-glow-sm"
              >
                <div className="grid h-20 w-20 flex-shrink-0 place-items-center rounded-xl border border-white/10 bg-brand/10 transition group-hover:bg-brand/20">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={64}
                    height={64}
                    className="h-14 w-14 object-contain"
                  />
                </div>
                <div>
                  <h5 className="mb-1 text-lg text-white">{item.title}</h5>
                  <p className="text-sm text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-brand/20 blur-3xl" />
            <Image
              src="/img/about.png"
              alt="About ZeroOn Tech"
              width={600}
              height={600}
              className="mx-auto h-auto w-full max-w-md animate-float drop-shadow-2xl lg:max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
