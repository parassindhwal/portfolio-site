import { ChevronDown } from "lucide-react";
import { experience } from "@/content/experience";
import { RichText } from "../RichText";
import { Section, TagList } from "../ui";

const listClass = "list-disc space-y-2 pl-4 text-sm text-pretty text-muted marker:text-border";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-12 border-l border-border pl-6">
        {experience.map((job) => {
          const shown = job.highlights.slice(0, job.highlightCount ?? job.highlights.length);
          const more = job.highlights.slice(shown.length);
          return (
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
              <ul className={`mt-4 ${listClass}`}>
                {shown.map((h) => (
                  <li key={h.slice(0, 40)}>
                    <RichText text={h} />
                  </li>
                ))}
              </ul>
              {more.length > 0 && (
                <details className="group mt-2">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-md py-1 text-sm text-accent hover:underline [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Show {more.length} more</span>
                    <span className="hidden group-open:inline">Show less</span>
                    <ChevronDown size={14} aria-hidden className="transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className={`mt-2 ${listClass}`}>
                    {more.map((h) => (
                      <li key={h.slice(0, 40)}>
                        <RichText text={h} />
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              <div className="mt-4">
                <TagList items={job.stack} />
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
