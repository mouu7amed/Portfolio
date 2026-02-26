"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  title: string;
  label?: string;
}

export const SectionHeading = ({ title, label }: SectionHeadingProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;

    gsap.from(ref.current, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="mb-20">
      {label && (
        <span className="text-gradient font-mono text-xs font-medium uppercase tracking-[0.3em]">
          {label}
        </span>
      )}
      <h2 className="mt-3 text-5xl font-black tracking-[-0.03em] md:text-6xl lg:text-7xl">
        {title}
      </h2>
    </div>
  );
};
