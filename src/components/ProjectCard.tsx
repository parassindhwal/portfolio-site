import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { GitHubIcon } from "./BrandIcons";
import { TagList } from "./ui";

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, summary, stack, links, caseStudy, kind, year } = project;
  return (
    <article className="group relative flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/50">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold">
          {caseStudy ? (
            // Stretched link: the whole card opens the case study.
            <Link href={`/projects/${slug}`} className="after:absolute after:inset-0 after:rounded-xl">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <span className="shrink-0 font-mono text-xs text-muted">
          {kind === "work" ? "Work" : "Personal"}
          {year ? ` · ${year}` : ""}
        </span>
      </div>
      <p className="mt-2 flex-1 text-sm text-pretty text-muted">{summary}</p>
      <div className="mt-4">
        <TagList items={stack} />
      </div>
      {(caseStudy || links?.live || links?.github) && (
        <div className="relative z-10 mt-4 flex flex-wrap gap-4 text-sm">
          {caseStudy && (
            <Link href={`/projects/${slug}`} className="inline-flex items-center gap-1 text-accent hover:underline">
              Case study <ArrowUpRight size={14} aria-hidden />
            </Link>
          )}
          {links?.live && (
            <a href={links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
              Live <ArrowUpRight size={14} aria-hidden />
              <span className="sr-only">(opens {title} in a new tab)</span>
            </a>
          )}
          {links?.github && (
            <a href={links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
              <GitHubIcon size={14} /> Code
              <span className="sr-only">for {title} on GitHub</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}
