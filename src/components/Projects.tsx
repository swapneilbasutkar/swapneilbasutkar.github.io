import { portfolio } from "@/content/portfolio";
import { Section } from "./Section";
import { ProjectPanel } from "./ProjectPanel";

export function Projects() {
  const featured = portfolio.projects.filter((p) => p.featured);
  const rest = portfolio.projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      label="projects/"
      command="ls projects/"
      description="Two published npm libraries and enterprise work I owned end to end. Internal work is summarised without client detail."
    >
      {/* Collapsed by default so the projects take a single line of height. */}
      <details id="projects-list" className="group">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded border border-line-strong px-4 py-2.5 text-sm text-fg transition-colors marker:hidden hover:border-amber/60 hover:text-amber [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden="true"
            className="text-dim transition-transform group-open:rotate-90"
          >
            ▸
          </span>
          <span className="group-open:hidden">Show projects ({portfolio.projects.length})</span>
          <span className="hidden group-open:inline">Hide projects</span>
        </summary>

        <div className="mt-6 space-y-6">
          {featured.map((project) => (
            <ProjectPanel key={project.slug} project={project} />
          ))}
        </div>

        {rest.length > 0 ? (
          <>
            <h3 className="mt-12 mb-5 text-sm text-dim">
              <span aria-hidden="true" className="mr-1.5">
                {"//"}
              </span>
              Also shipped
            </h3>
            <div className="grid gap-6 xl:grid-cols-2">
              {rest.map((project) => (
                <ProjectPanel key={project.slug} project={project} />
              ))}
            </div>
          </>
        ) : null}
      </details>
    </Section>
  );
}
