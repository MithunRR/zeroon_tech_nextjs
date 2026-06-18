import Image from "next/image";
import Link from "next/link";
import { allProjects } from "@/lib/siteData";

export const metadata = {
  title: "Projects | 1TechSpace.in",
  description:
    "Explore the full portfolio of software solutions built by 1TechSpace — AI platforms, event management systems, cloud POS, e-commerce, and custom business software.",
};

function ProjectCard({ project }) {
  const linked = Boolean(project.url);
  const Wrapper = linked ? "a" : "div";
  const wrapperProps = linked
    ? {
        href: project.url,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": `Open ${project.title} in a new tab`,
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`glass group flex flex-col overflow-hidden rounded-2xl transition duration-300 ${
        linked ? "hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-glow" : ""
      }`}
    >
      <div className="relative h-52 overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            width={600}
            height={400}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : project.logo ? (
          // Logo centered on a branded background (contained, not cropped)
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-600 to-surface-900 p-8">
            <Image
              src={project.logo}
              alt={`${project.title} logo`}
              width={300}
              height={160}
              className="max-h-full w-auto max-w-[80%] object-contain transition duration-500 group-hover:scale-105"
            />
          </div>
        ) : (
          // Branded placeholder for projects without a screenshot or logo
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-600 to-surface-900">
            <span className="bg-gradient-to-b from-white to-brand bg-clip-text text-5xl font-bold text-transparent">
              {project.title.charAt(0)}
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-0.5 text-xs font-medium text-white shadow-glow-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-center gap-2 text-lg text-white">
          {project.title}
          {linked && (
            <i className="bx bx-link-external text-base text-brand opacity-0 transition group-hover:opacity-100" />
          )}
        </h3>
        <p className="mt-2 flex-1 text-sm text-muted">{project.description}</p>
        {linked ? (
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            Visit site <i className="bx bx-right-arrow-alt transition group-hover:translate-x-1" />
          </span>
        ) : (
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/40">
            Private project
          </span>
        )}
      </div>
    </Wrapper>
  );
}

export default function ProjectsPage() {
  return (
    <article className="relative">
      <header className="relative border-b border-white/10 py-16 sm:py-20">
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <span className="mb-4 inline-block rounded-full border border-brand/30 bg-brand/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Portfolio
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl">All Projects</h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            A complete look at the software we&apos;ve built — from AI-powered platforms and event
            management systems to cloud POS, e-commerce, and custom business software.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand transition hover:gap-3"
          >
            <i className="bx bx-left-arrow-alt text-lg" /> Back to home
          </Link>
        </div>
      </div>
    </article>
  );
}
