"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/content/profile";

const nav = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== "/") return;
    const els = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [pathname]);

  const links = nav.map((n) => (
    <Link
      key={n.id}
      href={`/#${n.id}`}
      onClick={() => setOpen(false)}
      aria-current={active === n.id ? "true" : undefined}
      className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg aria-[current]:text-fg aria-[current]:font-medium"
    >
      {n.label}
    </Link>
  ));
  links.push(
    <Link
      key="resume"
      href="/resume"
      onClick={() => setOpen(false)}
      aria-current={pathname === "/resume" ? "page" : undefined}
      className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg aria-[current]:text-fg aria-[current]:font-medium"
    >
      Resume
    </Link>,
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-semibold tracking-tight">
          {profile.shortName}
          <span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="hidden sm:flex">
            {links}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            className="rounded-md p-2 text-muted hover:text-fg sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="flex flex-col border-t border-border/60 px-2 py-2 sm:hidden"
        >
          {links}
        </nav>
      )}
    </header>
  );
}
