"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Cloud, Database, Gauge, Layout, Plug, Server } from "lucide-react";
import { resumeData } from "@/data/resume";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SkillCard } from "./SkillCard";

gsap.registerPlugin(ScrollTrigger);

const categoryMeta: Record<string, { icon: typeof Code2; color: string }> = {
  Languages:      { icon: Code2,    color: "#a78bfa" },
  Frontend:       { icon: Layout,   color: "#22d3ee" },
  Backend:        { icon: Server,   color: "#34d399" },
  Databases:      { icon: Database, color: "#fbbf24" },
  Infrastructure: { icon: Cloud,    color: "#f472b6" },
  Performance:    { icon: Gauge,    color: "#fb923c" },
  Integrations:   { icon: Plug,     color: "#c084fc" },
};

export const Skills = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!gridRef.current) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      ".skill-card",
      gridRef.current
    );

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          delay: (i % 3) * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, { scope: gridRef });

  return (
    <section id="skills" className="relative py-32 sm:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="Expertise" title="Skills & Tools" />

        <div
          ref={gridRef}
          className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {resumeData.skills.map((category) => {
            const meta = categoryMeta[category.category];

            return (
              <SkillCard
                key={category.category}
                category={category}
                icon={meta?.icon ?? Code2}
                color={meta?.color ?? "#a78bfa"}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
