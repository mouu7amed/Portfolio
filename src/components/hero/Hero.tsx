"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, FileText } from "lucide-react";
import { resumeData } from "@/data/resume";
import { useMagnetic } from "@/hooks/useMagnetic";
import { useMousePosition } from "@/hooks/useMousePosition";
import { AuroraBackground } from "./AuroraBackground";
import { HeroTitle } from "./HeroTitle";

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const sectionRef = useMousePosition<HTMLElement>();
  const contentRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const viewWorkBtn = useMagnetic<HTMLAnchorElement>(0.3);
  const resumeBtn = useMagnetic<HTMLAnchorElement>(0.3);

  // Entrance animations (subtitle, tagline, CTAs)
  useGSAP(() => {
    if (!subtitleRef.current || !ctaRef.current) return;

    const tl = gsap.timeline({ delay: 1.3 });

    tl.from(subtitleRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    if (taglineRef.current) {
      tl.from(taglineRef.current, {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.5");
    }

    tl.from(ctaRef.current.children, {
      y: 25,
      opacity: 0,
      scale: 0.9,
      stagger: 0.12,
      duration: 0.7,
      ease: "back.out(1.7)",
    }, "-=0.4");

    if (scrollRef.current) {
      tl.from(scrollRef.current, { opacity: 0, duration: 0.5 }, "-=0.2");
    }
  }, { scope: sectionRef });

  // Parallax fade on scroll
  useGSAP(() => {
    if (!contentRef.current) return;

    gsap.to(contentRef.current, {
      y: -80,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "60% top",
        scrub: 0.5,
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <AuroraBackground />

      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center gap-6 px-6 text-center"
      >
        {/* Status badge */}
        <div className="flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs font-medium text-muted-foreground">
            Available for opportunities
          </span>
        </div>

        <HeroTitle />

        <p
          ref={subtitleRef}
          className="text-gradient font-mono text-sm font-medium uppercase tracking-[0.3em] sm:text-base"
        >
          Senior Software Engineer
        </p>

        <p
          ref={taglineRef}
          className="max-w-md text-base text-muted-foreground sm:text-lg"
        >
          Building high-performance systems across AI, SaaS & B2B at{" "}
          <span className="font-medium text-foreground">
            {resumeData.experience[0].company}
          </span>
          .
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex items-center gap-4 pt-4">
          <a
            ref={viewWorkBtn.ref}
            onMouseMove={viewWorkBtn.handleMouseMove}
            onMouseLeave={viewWorkBtn.handleMouseLeave}
            href="#experience"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:shadow-lg hover:shadow-primary/20"
          >
            <ArrowDown className="size-4" />
            View My Work
          </a>
          <a
            ref={resumeBtn.ref}
            onMouseMove={resumeBtn.handleMouseMove}
            onMouseLeave={resumeBtn.handleMouseLeave}
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex h-12 items-center gap-2 rounded-full px-8 text-sm font-medium transition-all hover:bg-white/10"
          >
            <FileText className="size-4" />
            Resume
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Scroll
        </span>
        <div className="flex h-12 w-5 items-start justify-center rounded-full border border-muted-foreground/20 p-1">
          <div className="h-2 w-1 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
};
