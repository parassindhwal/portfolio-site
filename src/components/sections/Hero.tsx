import { ArrowRight, FileText } from "lucide-react";
import { profile } from "@/content/profile";
import { SocialLinks } from "../Footer";

export function Hero() {
  return (
    <section className="pt-20 pb-8 sm:pt-28">
      <p className="font-mono text-sm text-accent">Hi, I&apos;m {profile.shortName} 👋</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {profile.headline}
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{profile.tagline}</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          View my work <ArrowRight size={16} aria-hidden />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
        >
          Get in touch
        </a>
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            <FileText size={16} aria-hidden /> Resume
          </a>
        )}
      </div>
      <div className="mt-6 -ml-2">
        <SocialLinks size={20} />
      </div>
    </section>
  );
}
