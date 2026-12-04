import { coreSkills, skills } from "@/content/skills";
import { Section, TagList } from "../ui";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <h3 className="mb-3 text-sm font-medium">Core stack</h3>
      <ul className="flex flex-wrap gap-2">
        {coreSkills.map((s) => (
          <li
            key={s}
            className="rounded-full border border-accent/40 bg-accent-soft/40 px-3 py-1 text-sm font-medium"
          >
            {s}
          </li>
        ))}
      </ul>
      <h3 className="mt-10 mb-4 text-sm font-medium text-muted">Also worked with</h3>
      <dl className="grid gap-6 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="mb-2 text-sm font-medium">{s.group}</dt>
            <dd>
              <TagList items={s.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
