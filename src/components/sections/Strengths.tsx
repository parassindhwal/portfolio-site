import { Gauge, Layers, MousePointerClick } from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "../Reveal";

const icons = [MousePointerClick, Gauge, Layers];

export function Strengths() {
  return (
    <section aria-label="What I do" className="pt-4 pb-8">
      <Reveal>
        <ul className="grid gap-4 sm:grid-cols-3">
          {profile.strengths.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={s.title} className="rounded-xl border border-border bg-surface p-5">
                <Icon size={20} className="text-accent" aria-hidden />
                <h2 className="mt-3 font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm text-pretty text-muted">{s.body}</p>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
