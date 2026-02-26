"use client";

import type { LucideIcon } from "lucide-react";
import type { SkillCategory } from "@/types";

interface SkillCardProps {
  category: SkillCategory;
  icon: LucideIcon;
  color: string;
}

export const SkillCard = ({
  category,
  icon: Icon,
  color,
}: SkillCardProps) => {
  return (
    <div className="skill-card group relative h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-md">
      {/* Accent top bar */}
      <div
        className="h-[2px]"
        style={{ background: color }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="mb-5 flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg"
            style={{ backgroundColor: `color-mix(in srgb, ${color} 18%, transparent)` }}
          >
            <Icon className="size-4" style={{ color }} />
          </div>
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
            {category.category}
          </h3>
        </div>

        {/* Skills as pills */}
        <div className="flex flex-wrap gap-2">
          {category.items.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
