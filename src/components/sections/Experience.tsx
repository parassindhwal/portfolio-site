import { experience } from "@/content/experience";
import { Section, TagList } from "../ui";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-12 border-l border-border pl-6">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[29.5px] size-2.5 rounded-full ring-4 ring-bg ${
                job.end === "Present" ? "bg-accent" : "bg-border"
              }`}
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-semibold">
                {job.role} <span className="text-muted">·</span> {job.company}
              </h3>
              <p className="font-mono text-xs text-muted">
                {job.start} – {job.end}
              </p>
            </div>
            {job.product && <p className="mt-1 text-sm text-muted">{job.product}</p>}
            <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-pretty text-muted marker:text-border">
              {job.highlights.map((h) => (
                <li key={h.slice(0, 32)}>{h}</li>
              ))}
            </ul>
            <div className="mt-4">
              <TagList items={job.stack} />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
