"use client";

import { resumeData } from "@/data/resume";

interface ExperienceProgressProps {
  activeIndex: number;
  accentColors: string[];
}

export const ExperienceProgress = ({
  activeIndex,
  accentColors,
}: ExperienceProgressProps) => {
  return (
    <div className="hidden items-center gap-0 md:flex">
      {resumeData.experience.map((exp, i) => {
        const isActive = i === activeIndex;
        const isPast = i < activeIndex;

        return (
          <div key={exp.company} className="flex items-center">
            {/* Dot */}
            <div className="relative flex items-center justify-center">
              {isActive && (
                <span
                  className="absolute h-5 w-5 animate-ping rounded-full opacity-20"
                  style={{ backgroundColor: accentColors[i] }}
                />
              )}
              <span
                className="relative z-10 h-2.5 w-2.5 rounded-full border-2 transition-all duration-500"
                style={{
                  backgroundColor:
                    isActive || isPast ? accentColors[i] : "transparent",
                  borderColor:
                    isActive || isPast
                      ? accentColors[i]
                      : "var(--muted-foreground)",
                  transform: isActive ? "scale(1.4)" : "scale(1)",
                }}
              />
            </div>

            {/* Label */}
            <span
              className="ml-2 whitespace-nowrap font-mono text-[11px] uppercase tracking-wider transition-all duration-300"
              style={{
                color: isActive ? accentColors[i] : undefined,
                opacity: isActive ? 1 : isPast ? 0.5 : 0.3,
              }}
            >
              {exp.company}
            </span>

            {/* Connecting line */}
            {i < resumeData.experience.length - 1 && (
              <div className="mx-3 h-px w-8 shrink-0 overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    backgroundColor: isPast
                      ? accentColors[i]
                      : "transparent",
                    transform: isPast ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left",
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
