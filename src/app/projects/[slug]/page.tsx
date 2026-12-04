import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies, getProject } from "@/content/projects";
import { GitHubIcon } from "@/components/BrandIcons";
import { TagList } from "@/components/ui";

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.caseStudy) notFound();
  const { title, summary, stack, links, caseStudy, kind, year } = project;

  return (
    <article className="pt-12 pb-8 sm:pt-16">
      <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft size={16} aria-hidden /> All projects
      </Link>

      <header className="mt-8">
        <p className="font-mono text-sm text-accent">
          {kind === "work" ? "Work project" : "Personal project"}
          {year ? ` · ${year}` : ""}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg text-pretty text-muted">{summary}</p>
        <div className="mt-6">
          <TagList items={stack} />
        </div>
        {(links?.live || links?.github) && (
          <div className="mt-6 flex gap-4 text-sm">
            {links.live && (
              <a href={links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
                Live site <ArrowUpRight size={14} aria-hidden />
              </a>
            )}
            {links.github && (
              <a href={links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
                <GitHubIcon size={14} /> Source code
              </a>
            )}
          </div>
        )}
        {kind === "work" && (
          <p className="mt-6 text-sm text-muted">
            This is proprietary work, so there&apos;s no public link or code. Happy to walk through it in a conversation.
          </p>
        )}
      </header>

      <div className="mt-12 space-y-10">
        <CaseSection title="Context">
          <p>{caseStudy.context}</p>
        </CaseSection>
        {caseStudy.role && (
          <CaseSection title="My role">
            <p>{caseStudy.role}</p>
          </CaseSection>
        )}
        <CaseSection title="What I built">
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            {caseStudy.built.map((b) => <li key={b.slice(0, 32)}>{b}</li>)}
          </ul>
        </CaseSection>
        {caseStudy.decisions && caseStudy.decisions.length > 0 && (
          <CaseSection title="Key decisions">
            <ul className="list-disc space-y-2 pl-5 marker:text-accent">
              {caseStudy.decisions.map((d) => <li key={d.slice(0, 32)}>{d}</li>)}
            </ul>
          </CaseSection>
        )}
        <CaseSection title="Outcome">
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            {caseStudy.outcome.map((o) => <li key={o.slice(0, 32)}>{o}</li>)}
          </ul>
        </CaseSection>
      </div>
    </article>
  );
}

function CaseSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-mono text-sm tracking-widest text-accent uppercase">{title}</h2>
      <div className="text-pretty text-muted">{children}</div>
    </section>
  );
}
