"use client";

import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { resumeData } from "@/data/resume";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ExperienceCard } from "./ExperienceCard";

gsap.registerPlugin(ScrollTrigger);

const accentColors = [
  "oklch(0.65 0.28 270)",
  "oklch(0.7 0.19 195)",
  "oklch(0.7 0.17 163)",
  "oklch(0.65 0.25 330)",
];

export const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Track which card is in viewport
  useEffect(() => {
    const cards = document.querySelectorAll(".exp-card");
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-15% 0px -35% 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // Per-card entrance animations
  useGSAP(() => {
    if (!cardsRef.current) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      ".exp-card",
      cardsRef.current
    );

    cards.forEach((card) => {
      const content = card.querySelector(".exp-card-inner");

      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Stagger content inside each card
      if (content) {
        const children = content.querySelectorAll(".exp-stagger");
        if (children.length) {
          gsap.from(children, {
            y: 20,
            opacity: 0,
            stagger: 0.08,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          });
        }
      }
    });
  }, { scope: cardsRef });

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-32 sm:py-40"
    >
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading label="Career" title="Experience" />

        <div className="flex gap-10 lg:gap-16">
          {/* Sticky sidebar — desktop */}
          <div className="hidden w-44 shrink-0 md:block">
            <div className="sticky top-32">
              {/* Counter */}
              <div className="mb-8 flex items-baseline gap-1.5">
                <span
                  className="font-mono text-5xl font-black tabular-nums tracking-tighter transition-colors duration-300"
                  style={{ color: accentColors[activeIndex] }}
                >
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-sm text-muted-foreground/40">
                  / {String(resumeData.experience.length).padStart(2, "0")}
                </span>
              </div>

              {/* Vertical timeline */}
              <div className="flex flex-col">
                {resumeData.experience.map((exp, i) => {
                  const isActive = i === activeIndex;
                  const isPast = i < activeIndex;

                  return (
                    <div key={exp.company} className="flex gap-3">
                      {/* Line + dot */}
                      <div className="flex flex-col items-center">
                        <div
                          className="h-3 w-3 shrink-0 rounded-full border-2 transition-all duration-400"
                          style={{
                            backgroundColor:
                              isActive || isPast
                                ? accentColors[i]
                                : "transparent",
                            borderColor:
                              isActive || isPast
                                ? accentColors[i]
                                : "var(--border)",
                            boxShadow: isActive
                              ? `0 0 10px ${accentColors[i]}`
                              : "none",
                          }}
                        />
                        {i < resumeData.experience.length - 1 && (
                          <div className="my-1 w-px flex-1 bg-border transition-colors duration-400" />
                        )}
                      </div>

                      {/* Label */}
                      <div className="pb-6">
                        <span
                          className="block font-mono text-[11px] uppercase tracking-wider transition-all duration-300"
                          style={{
                            color: isActive ? accentColors[i] : undefined,
                            opacity: isActive ? 1 : isPast ? 0.55 : 0.3,
                          }}
                        >
                          {exp.company}
                        </span>
                        {isActive && (
                          <span className="mt-0.5 block font-mono text-[10px] text-muted-foreground/50">
                            {exp.period}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Cards column */}
          <div ref={cardsRef} className="flex-1 space-y-6">
            {resumeData.experience.map((exp, i) => (
              <div key={exp.company} className="exp-card" data-index={i}>
                <ExperienceCard
                  experience={exp}
                  isCurrent={i === 0}
                  accentColor={accentColors[i]}
                  index={i}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
