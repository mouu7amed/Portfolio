"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export const useMousePosition = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const pctX = (e.clientX / window.innerWidth) * 100;
      const pctY = (e.clientY / window.innerHeight) * 100;

      gsap.to(el, {
        "--mouse-x": `${pctX}%`,
        "--mouse-y": `${pctY}%`,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return ref;
};
