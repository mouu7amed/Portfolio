"use client";

import { MapPin, Briefcase } from "lucide-react";
import type { Experience } from "@/types";
import { oklchAlpha } from "@/lib/utils";

interface ExperienceCardProps {
  experience: Experience;
  isCurrent: boolean;
  accentColor: string;
  index: number;
}

export const ExperienceCard = ({
  experience,
  isCurrent,
  accentColor,
  index,
}: ExperienceCardProps) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg">
      {/* Accent top bar — inside overflow-hidden so it clips to border-radius */}
      <div
        className="h-[2px]"
        style={{
          background: `linear-gradient(90deg, ${accentColor} 0%, ${oklchAlpha(accentColor, "20%")} 100%)`,
        }}
      />

      <div className="exp-card-inner p-7 sm:p-9">
        {/* Step + Period row */}
        <div className="exp-stagger mb-6 flex items-center justify-between">
          <span
            className="font-mono text-sm font-bold"
            style={{ color: accentColor }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {experience.period}
          </span>
        </div>

        {/* Title */}
        <h3 className="exp-stagger text-2xl font-bold tracking-tight">
          {experience.title}
        </h3>

        {/* Company + Location */}
        <div className="exp-stagger mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Briefcase className="size-3.5" style={{ color: accentColor }} />
            <span className="font-semibold text-foreground">
              {experience.company}
            </span>
          </span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5" />
            {experience.location}
          </span>
          {isCurrent && (
            <span className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ backgroundColor: accentColor }}
                />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
              </span>
              <span className="text-xs font-medium" style={{ color: accentColor }}>
                Current
              </span>
            </span>
          )}
        </div>

        {/* Separator */}
        <div className="exp-stagger my-6 h-px bg-border" />

        {/* Highlights */}
        <ul className="space-y-3">
          {experience.highlights.map((highlight, i) => (
            <li
              key={i}
              className="exp-stagger flex gap-3 text-sm leading-relaxed text-muted-foreground"
            >
              <span
                className="mt-[7px] block h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
