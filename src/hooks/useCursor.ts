"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export const useCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (!dotRef.current || !ringRef.current) return;

    const dot = dotRef.current;
    const ring = ringRef.current;

    const qDotX = gsap.quickTo(dot, "left", { duration: 0, ease: "none" });
    const qDotY = gsap.quickTo(dot, "top", { duration: 0, ease: "none" });
    const qRingX = gsap.quickTo(ring, "left", {
      duration: 0.35,
      ease: "power3.out",
    });
    const qRingY = gsap.quickTo(ring, "top", {
      duration: 0.35,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      qDotX(e.clientX);
      qDotY(e.clientY);
      qRingX(e.clientX);
      qRingY(e.clientY);
    };

    const onEnterInteractive = () => {
      gsap.to(ring, { scale: 1.8, opacity: 0.3, duration: 0.3 });
      gsap.to(dot, { scale: 0.5, duration: 0.3 });
    };

    const onLeaveInteractive = () => {
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3 });
      gsap.to(dot, { scale: 1, duration: 0.3 });
    };

    const addListeners = () => {
      const targets = document.querySelectorAll(
        "a, button, [data-cursor='pointer']"
      );
      targets.forEach((el) => {
        el.addEventListener("mouseenter", onEnterInteractive);
        el.addEventListener("mouseleave", onLeaveInteractive);
      });
      return targets;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    const targets = addListeners();

    // Re-scan on DOM changes (e.g., route transition)
    const observer = new MutationObserver(() => {
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterInteractive);
        el.removeEventListener("mouseleave", onLeaveInteractive);
      });
      addListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      observer.disconnect();
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterInteractive);
        el.removeEventListener("mouseleave", onLeaveInteractive);
      });
    };
  }, []);

  return { dotRef, ringRef };
};
