"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { Navbar } from "@/components/shared/Navbar";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Experience } from "@/components/experience/Experience";
import { Skills } from "@/components/skills/Skills";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/shared/Footer";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  // Recalculate all trigger positions after everything renders
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();

    // Multiple refreshes to catch layout shifts from fonts, images, pins
    const t1 = setTimeout(refresh, 300);
    const t2 = setTimeout(refresh, 1000);
    const t3 = setTimeout(refresh, 2500);

    // Also refresh after full page load (fonts, etc.)
    window.addEventListener("load", refresh);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <div className="grain">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
