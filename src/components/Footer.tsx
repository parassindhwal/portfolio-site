import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { profile } from "@/content/profile";

export function SocialLinks({ size = 18 }: { size?: number }) {
  const items = [
    { href: profile.socials.github, label: "GitHub", icon: <GitHubIcon size={size} /> },
    { href: profile.socials.linkedin, label: "LinkedIn", icon: <LinkedInIcon size={size} /> },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail size={size} aria-hidden /> },
  ];
  return (
    <ul className="flex items-center gap-1">
      {items.map((i) => (
        <li key={i.label}>
          <a
            href={i.href}
            target={i.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={i.label}
            className="inline-flex rounded-md p-2 text-muted transition-colors hover:text-fg"
          >
            {i.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
        <p>
          © <CopyrightYear /> {profile.name}
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
