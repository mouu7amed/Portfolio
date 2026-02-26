"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";

export const useMouseGlow = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    gsap.to(el, {
      "--mouse-x": `${x}%`,
      "--mouse-y": `${y}%`,
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    gsap.to(el, {
      "--mouse-x": "50%",
      "--mouse-y": "50%",
      duration: 0.5,
      ease: "power2.out",
    });
  }, []);

  return { ref, onMouseMove, onMouseLeave };
};
