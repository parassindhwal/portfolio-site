import type { Metadata } from "next";
import { profile, siteUrl } from "@/content/profile";
import { education, experience } from "@/content/experience";
import { coreSkills, skills } from "@/content/skills";
import { featuredProjects } from "@/content/projects";
import { RichText } from "@/components/RichText";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.role}.`,
};

const display = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function ResumePage() {
  return (
    <div className="resume pt-12 pb-8 sm:pt-16">
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4">
        <p className="text-sm text-muted">
          Generated from this site&apos;s content. Use <strong className="text-fg">Download PDF</strong> and choose
          &ldquo;Save as PDF&rdquo;.
        </p>
        <PrintButton />
      </div>

      <header>
        <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
        <p className="mt-1 text-lg">
          {profile.role} · {profile.currentTitle} · {profile.years}
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li>{profile.location}</li>
          <li>
            <a href={`mailto:${profile.email}`} className="hover:text-fg">{profile.email}</a>
          </li>
          <li>
            <a href={siteUrl} className="hover:text-fg">{display(siteUrl)}</a>
          </li>
          <li>
            <a href={profile.socials.github} className="hover:text-fg">{display(profile.socials.github)}</a>
          </li>
          <li>
            <a href={profile.socials.linkedin} className="hover:text-fg">{display(profile.socials.linkedin)}</a>
          </li>
        </ul>
      </header>

      <ResumeSection title="Summary">
        <p>{profile.about[0]}</p>
      </ResumeSection>

      <ResumeSection title="Experience">
        <div className="space-y-6">
          {experience.map((job) => (
            <div key={job.company} className="avoid-break">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-semibold text-fg">
                  {job.role}, {job.company}
                </h3>
                <p className="text-sm">
                  {job.start} – {job.end} · {job.location}
                </p>
              </div>
              {job.product && <p className="text-sm italic">{job.product}</p>}
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {job.highlights.map((h) => (
                  <li key={h.slice(0, 40)}>
                    <RichText text={h} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Skills">
        <dl className="space-y-1">
          <div>
            <dt className="inline font-medium text-fg">Core: </dt>
            <dd className="inline">{coreSkills.join(", ")}</dd>
          </div>
          {skills
            .filter((s) => s.group !== "Focus")
            .map((s) => (
              <div key={s.group}>
                <dt className="inline font-medium text-fg">{s.group}: </dt>
                <dd className="inline">{s.items.join(", ")}</dd>
              </div>
            ))}
        </dl>
      </ResumeSection>

      <ResumeSection title="Selected projects">
        <ul className="space-y-2">
          {featuredProjects.map((p) => (
            <li key={p.slug} className="avoid-break">
              <span className="font-medium text-fg">{p.title}</span>
              {p.kind === "personal" && " (personal)"} · {p.summary}{" "}
              <span className="text-sm">[{p.stack.join(", ")}]</span>
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title="Education">
        <p>
          <span className="font-medium text-fg">{education.degree}</span>, {education.school}, {education.location} ·{" "}
          {education.years}
        </p>
      </ResumeSection>
    </div>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 border-b border-border pb-1 font-mono text-sm tracking-widest text-accent uppercase">
        {title}
      </h2>
      <div className="text-sm text-pretty text-muted">{children}</div>
    </section>
  );
}
