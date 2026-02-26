"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationOptions {
  y?: number;
  x?: number;
  opacity?: number;
  scale?: number;
  rotation?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  start?: string;
  ease?: string;
  children?: boolean;
}

export const useScrollAnimation = <T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) => {
  const ref = useRef<T>(null);

  const {
    y = 60,
    x = 0,
    opacity = 0,
    scale = 1,
    rotation = 0,
    duration = 1,
    delay = 0,
    stagger = 0.12,
    start = "top 85%",
    ease = "power3.out",
    children = false,
  } = options;

  useGSAP(() => {
    if (!ref.current) return;

    const targets = children ? ref.current.children : ref.current;

    gsap.from(targets, {
      y,
      x,
      opacity,
      scale,
      rotation,
      duration,
      delay,
      stagger: children ? stagger : 0,
      ease,
      scrollTrigger: {
        trigger: ref.current,
        start,
        toggleActions: "play none none none",
      },
    });
  }, { scope: ref });

  return ref;
};
