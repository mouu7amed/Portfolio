"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealType = "wipe-up" | "circle";

interface SectionRevealOptions {
  type?: RevealType;
  scrub?: number;
  start?: string;
  end?: string;
}

const clipPaths: Record<RevealType, { from: string; to: string }> = {
  "wipe-up": {
    from: "inset(8% 4% 8% 4% round 2rem)",
    to: "inset(0% 0% 0% 0% round 0rem)",
  },
  circle: {
    from: "circle(0% at 50% 100%)",
    to: "circle(150% at 50% 50%)",
  },
};

export const useSectionReveal = <T extends HTMLElement>(
  options: SectionRevealOptions = {}
) => {
  const ref = useRef<T>(null);

  const {
    type = "wipe-up",
    scrub = 0.5,
    start = "top 95%",
    end = "top 30%",
  } = options;

  useGSAP(() => {
    if (!ref.current) return;

    const paths = clipPaths[type];

    gsap.fromTo(
      ref.current,
      { clipPath: paths.from },
      {
        clipPath: paths.to,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start,
          end,
          scrub,
        },
      }
    );
  }, { scope: ref });

  return ref;
};
