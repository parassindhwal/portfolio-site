import { featuredProjects } from "@/content/projects";
import { ProjectCard } from "../ProjectCard";
import { Section } from "../ui";

export function Projects() {
  const work = featuredProjects.filter((p) => p.kind === "work");
  const personal = featuredProjects.filter((p) => p.kind === "personal");
  return (
    <Section id="projects" title="Projects">
      {work.length > 0 && (
        <>
          <h3 className="mb-4 text-lg font-semibold">Selected work</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {work.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </>
      )}
      {personal.length > 0 && (
        <>
          <h3 className="mt-12 mb-4 text-lg font-semibold">Personal projects</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {personal.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
