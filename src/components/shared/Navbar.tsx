"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  // Scroll progress bar
  useGSAP(() => {
    if (!progressRef.current) return;

    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });
  }, { scope: navRef });

  // Entrance
  useGSAP(() => {
    if (!navRef.current) return;
    gsap.from(navRef.current, {
      y: -30,
      opacity: 0,
      duration: 0.8,
      delay: 1.6,
      ease: "power3.out",
    });
  }, { scope: navRef });

  // Scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -60% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Slide pill to active link
  useEffect(() => {
    if (!pillRef.current || !linksRef.current || !activeSection) return;

    const activeLink = linksRef.current.querySelector(
      `a[href="${activeSection}"]`
    ) as HTMLElement | null;

    if (activeLink) {
      gsap.to(pillRef.current, {
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
        duration: 0.4,
        ease: "power3.inOut",
      });
    } else {
      gsap.to(pillRef.current, { opacity: 0, duration: 0.2 });
    }
  }, [activeSection]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-background/60 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div
        ref={progressRef}
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0"
        style={{
          background:
            "linear-gradient(90deg, var(--gradient-start), var(--gradient-mid), var(--gradient-end))",
        }}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#hero" className="group flex items-center gap-1.5 font-mono text-sm font-bold">
          <span className="text-gradient">MA</span>
          <span className="text-muted-foreground transition-colors group-hover:text-foreground">.dev</span>
        </a>

        {/* Desktop */}
        <div ref={linksRef} className="relative hidden items-center gap-1 md:flex">
          <div
            ref={pillRef}
            className="absolute top-0 h-full rounded-full bg-secondary opacity-0"
            style={{ transition: "none" }}
          />
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative z-10 rounded-full px-4 py-1.5 text-sm transition-colors duration-200 ${
                activeSection === link.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          {/* Mobile toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col items-center justify-center gap-10 py-20">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-3xl font-bold tracking-tight text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
