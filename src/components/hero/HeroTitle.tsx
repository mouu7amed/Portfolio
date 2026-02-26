"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { resumeData } from "@/data/resume";

export const HeroTitle = () => {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const lines = containerRef.current.querySelectorAll(".word-line");

    const tl = gsap.timeline({ delay: 0.4 });

    tl.set(containerRef.current, { visibility: "visible" });

    lines.forEach((line, i) => {
      tl.fromTo(
        line.querySelector(".word-inner"),
        { yPercent: 110, rotateX: -40 },
        {
          yPercent: 0,
          rotateX: 0,
          duration: 1.2,
          ease: "power4.out",
        },
        i * 0.15
      );
    });
  }, { scope: containerRef });

  const nameParts = resumeData.contact.name.split(" ");

  return (
    <h1
      ref={containerRef}
      className="invisible text-[clamp(3.5rem,12vw,12rem)] font-black leading-[0.9] tracking-[-0.04em]"
      style={{ perspective: "1000px" }}
    >
      {nameParts.map((word, i) => (
        <span key={i} className="word-line block overflow-hidden">
          <span
            className={`word-inner block ${
              i === nameParts.length - 1 ? "text-shimmer" : ""
            }`}
            style={{ transformOrigin: "bottom center" }}
          >
            {word}
          </span>
        </span>
      ))}
    </h1>
  );
};
