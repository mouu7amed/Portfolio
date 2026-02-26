"use client";

import { useRef, useCallback } from "react";
import gsap from "gsap";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { oklchAlpha } from "@/lib/utils";

interface ContactLinkProps {
  label: string;
  display: string;
  href: string;
  icon: LucideIcon;
  color: string;
}

export const ContactLink = ({
  label,
  display,
  href,
  icon: Icon,
  color,
}: ContactLinkProps) => {
  const lineRef = useRef<HTMLDivElement>(null);

  const handleEnter = useCallback(() => {
    if (!lineRef.current) return;
    gsap.to(lineRef.current, {
      scaleX: 1,
      duration: 0.4,
      ease: "power3.out",
    });
  }, []);

  const handleLeave = useCallback(() => {
    if (!lineRef.current) return;
    gsap.to(lineRef.current, {
      scaleX: 0,
      duration: 0.3,
      ease: "power2.in",
    });
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="contact-link group relative flex h-full items-center justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:bg-card/80 sm:p-8"
      aria-label={label}
    >
      <div className="flex items-center gap-5">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: oklchAlpha(color, "12%") }}
        >
          <Icon className="size-6" style={{ color }} />
        </div>
        <div className="min-w-0">
          <div className="text-xl font-bold sm:text-2xl">{label}</div>
          <div className="truncate text-sm text-muted-foreground">
            {display}
          </div>
        </div>
      </div>

      <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />

      {/* Animated underline */}
      <div
        ref={lineRef}
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0"
        style={{ background: color }}
      />
    </a>
  );
};
