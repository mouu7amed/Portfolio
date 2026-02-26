"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin, Mail } from "lucide-react";
import { resumeData } from "@/data/resume";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactLink } from "./ContactLink";

gsap.registerPlugin(ScrollTrigger);

const contactLinks = [
  {
    label: "Email",
    href: `mailto:${resumeData.contact.email}`,
    icon: Mail,
    display: resumeData.contact.email,
    color: "oklch(0.65 0.28 270)",
  },
  {
    label: "LinkedIn",
    href: `https://${resumeData.contact.linkedin}`,
    icon: Linkedin,
    display: resumeData.contact.linkedin,
    color: "oklch(0.7 0.19 195)",
  },
  {
    label: "GitHub",
    href: `https://${resumeData.contact.github}`,
    icon: Github,
    display: resumeData.contact.github,
    color: "oklch(0.75 0.18 150)",
  },
];

export const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!headingRef.current) return;

    gsap.fromTo(
      headingRef.current,
      { y: 60, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
          invalidateOnRefresh: true,
        },
      }
    );
  }, { scope: sectionRef });

  useGSAP(() => {
    if (!linksRef.current) return;

    const links = gsap.utils.toArray<HTMLElement>(
      ".contact-link",
      linksRef.current
    );

    gsap.fromTo(
      links,
      { y: 40, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: linksRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
          invalidateOnRefresh: true,
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="contact" className="relative py-32 sm:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="Get in touch" title="Contact" />

        <div ref={headingRef} className="mb-16">
          <h3 className="text-6xl font-black tracking-[-0.04em] sm:text-8xl md:text-9xl">
            Let&apos;s <span className="text-gradient">Talk.</span>
          </h3>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Always interested in hearing about new opportunities, interesting
            projects, or just connecting with fellow engineers.
          </p>
        </div>

        <div ref={linksRef} className="grid gap-4 sm:grid-cols-3">
          {contactLinks.map((link) => (
            <ContactLink key={link.label} {...link} />
          ))}
        </div>
      </div>
    </section>
  );
};
