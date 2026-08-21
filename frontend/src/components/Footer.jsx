import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { IDENTITY, SOCIALS } from "../data/portfolio";

export const Footer = () => {
  const year = new Date().getFullYear();
  const links = [
    { key: "github", href: SOCIALS.github, icon: Github, label: "GitHub" },
    { key: "linkedin", href: SOCIALS.linkedin, icon: Linkedin, label: "LinkedIn" },
    { key: "email", href: `mailto:${SOCIALS.email}`, icon: Mail, label: "Email" },
  ];
  return (
    <footer className="border-t border-white/[0.08] bg-[#07080d]" data-testid="footer">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-lg font-bold text-white">{IDENTITY.logo}</div>
          <p className="mt-2 text-sm text-zinc-500">
            Designed &amp; Built by {IDENTITY.name}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              target={l.key === "email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={l.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors duration-200 hover:border-indigo-400/50 hover:text-white"
              data-testid={`footer-${l.key}`}
            >
              <l.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/[0.06] py-5">
        <p className="mx-auto max-w-7xl px-4 text-center font-mono text-xs text-zinc-600 sm:px-6 lg:px-8">
          © {year} {IDENTITY.name}. Built with React, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
};
