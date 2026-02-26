"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { resumeData } from "@/data/resume";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const footerLinks = [
  { icon: Github, href: `https://${resumeData.contact.github}`, label: "GitHub" },
  { icon: Linkedin, href: `https://${resumeData.contact.linkedin}`, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${resumeData.contact.email}`, label: "Email" },
];

export const Footer = () => {
  const ref = useScrollAnimation<HTMLElement>({ y: 20, duration: 0.6 });

  return (
    <footer ref={ref} className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="text-gradient font-mono text-sm font-bold">MA</span>
          <span className="text-xs text-muted-foreground">
            {resumeData.contact.name}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
              aria-label={link.label}
            >
              <link.icon className="size-4" />
            </a>
          ))}
        </div>

        <p className="font-mono text-[10px] text-muted-foreground/60">
          Next.js + GSAP + TypeScript
        </p>
      </div>
    </footer>
  );
};
