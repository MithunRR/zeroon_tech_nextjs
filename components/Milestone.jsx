import { milestones } from "@/lib/siteData";

export default function Milestone() {
  return (
    <section id="milestone" className="py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="glass relative overflow-hidden rounded-3xl px-6 py-12 shadow-glow-sm">
          {/* glow accents */}
          <div className="pointer-events-none absolute -left-16 top-0 h-48 w-48 rounded-full bg-brand/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-brand/20 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-y-10 text-center lg:grid-cols-4">
            {milestones.map((m) => (
              <div key={m.label}>
                <h1 className="bg-gradient-to-b from-white to-brand bg-clip-text text-4xl text-transparent sm:text-5xl">
                  {m.value}
                </h1>
                <p className="mb-0 mt-1 text-sm uppercase tracking-wider text-muted">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
