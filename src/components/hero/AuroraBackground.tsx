"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export const AuroraBackground = () => {
  const orbsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!orbsRef.current) return;

    const orbs = orbsRef.current.querySelectorAll(".aurora-orb");
    orbs.forEach((orb, i) => {
      gsap.to(orb, {
        x: `random(-150, 150)`,
        y: `random(-100, 100)`,
        scale: `random(0.7, 1.3)`,
        duration: `random(10, 18)`,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 1.5,
      });
    });
  }, { scope: orbsRef });

  return (
    <div
      ref={orbsRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(ellipse at var(--mouse-x, 50%) var(--mouse-y, 50%), oklch(0.65 0.28 270 / 6%), transparent 60%)",
      }}
    >
      <div
        className="aurora-orb absolute -top-[20%] right-[10%] h-[600px] w-[600px] rounded-full blur-[150px] opacity-[0.08] dark:opacity-20"
        style={{ background: "oklch(0.55 0.3 270)" }}
      />
      <div
        className="aurora-orb absolute top-[60%] -left-[10%] h-[500px] w-[500px] rounded-full blur-[140px] opacity-[0.06] dark:opacity-[0.15]"
        style={{ background: "oklch(0.6 0.22 195)" }}
      />
      <div
        className="aurora-orb absolute top-[20%] left-[50%] h-[400px] w-[400px] rounded-full blur-[130px] opacity-[0.05] dark:opacity-10"
        style={{ background: "oklch(0.7 0.18 155)" }}
      />
    </div>
  );
};
