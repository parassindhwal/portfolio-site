import { skills } from "@/content/skills";
import { Section, TagList } from "../ui";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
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
