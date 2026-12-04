import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { profile } from "@/content/profile";
import { SocialLinks } from "../Footer";

export function Hero() {
  return (
    <section className="pt-16 pb-8 sm:pt-24">
      <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          {profile.availability && (
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </p>
          )}
          <h1 className="mt-5">
            <span className="block text-lg font-medium text-muted">{profile.name}</span>
            <span className="mt-2 block text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {profile.headline}
            </span>
          </h1>
          <p className="mt-4 font-mono text-sm text-muted">
            {profile.currentTitle} · {profile.years} · {profile.coreStack}
          </p>
          <p className="mt-4 max-w-2xl text-lg text-pretty text-muted">{profile.tagline}</p>
        </div>
        {profile.photo && (
          <Image
            src={profile.photo}
            alt={`Photo of ${profile.name}`}
            width={112}
            height={112}
            priority
            className="size-24 shrink-0 rounded-full border border-border object-cover sm:size-28"
          />
        )}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          View my work <ArrowRight size={16} aria-hidden />
        </a>
        <Link
          href="/resume"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
        >
          <FileText size={16} aria-hidden /> Resume
        </Link>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-fg"
        >
          Get in touch
        </a>
      </div>
      <div className="mt-6 -ml-2">
        <SocialLinks size={20} />
      </div>
    </section>
  );
}
