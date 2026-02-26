"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { resumeData } from "@/data/resume";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { SectionHeading } from "@/components/shared/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  numericEnd: number;
  suffix: string;
  label: string;
  color: string;
}

const stats: StatItem[] = [
  { numericEnd: 4, suffix: "+", label: "Years\nExperience", color: "oklch(0.65 0.28 270)" },
  { numericEnd: 10, suffix: "+", label: "Projects\nShipped", color: "oklch(0.7 0.19 195)" },
  { numericEnd: 40, suffix: "%", label: "TTFB\nReduction", color: "oklch(0.75 0.18 150)" },
  { numericEnd: 60, suffix: "%", label: "API Speed\nGain", color: "oklch(0.75 0.2 55)" },
];

export const About = () => {
  const textRef = useScrollAnimation<HTMLDivElement>({ y: 40, duration: 1 });
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!statsRef.current) return;

    const cards = statsRef.current.querySelectorAll(".stat-card");

    cards.forEach((card, i) => {
      const numEl = card.querySelector(".stat-number");
      if (!numEl) return;

      const target = { val: 0 };
      const end = stats[i].numericEnd;
      const suffix = stats[i].suffix;

      gsap.from(card, {
        y: 60,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        delay: i * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });

      gsap.to(target, {
        val: end,
        duration: 2,
        delay: 0.3 + i * 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          (numEl as HTMLElement).textContent = Math.round(target.val) + suffix;
        },
      });
    });
  }, { scope: statsRef });

  return (
    <section id="about" className="relative py-32 sm:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="Who I am" title="About Me" />

        <div className="grid gap-20 lg:grid-cols-5">
          <div ref={textRef} className="lg:col-span-3">
            <p className="text-xl leading-relaxed text-muted-foreground sm:text-2xl">
              {resumeData.summary}
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="font-mono text-xs text-muted-foreground">
                {resumeData.contact.location}
              </span>
              <span className="text-muted-foreground/50">/</span>
              <span className="font-mono text-xs text-muted-foreground">
                {resumeData.experience[0].company}
              </span>
            </div>
          </div>

          <div ref={statsRef} className="grid grid-cols-2 gap-4 lg:col-span-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="stat-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-md"
              >
                <div
                  className="absolute top-0 left-0 h-0.5 w-full opacity-60 transition-opacity group-hover:opacity-100"
                  style={{ background: stat.color }}
                />
                <div
                  className="stat-number font-mono text-3xl font-bold tracking-tight sm:text-4xl"
                  style={{ color: stat.color }}
                >
                  0
                </div>
                <div className="mt-2 whitespace-pre-line text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
