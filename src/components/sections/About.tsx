import { GraduationCap, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { education } from "@/content/experience";
import { Section } from "../ui";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-pretty text-muted">
        {profile.about.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
      <dl className="mt-6 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:gap-6">
        <div className="flex items-center gap-2">
          <dt className="sr-only">Location</dt>
          <MapPin size={16} aria-hidden className="text-accent" />
          <dd>Based in {profile.location}</dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="sr-only">Education</dt>
          <GraduationCap size={16} aria-hidden className="text-accent" />
          <dd>
            {education.degree}, {education.school} ({education.years})
          </dd>
        </div>
      </dl>
    </Section>
  );
}
