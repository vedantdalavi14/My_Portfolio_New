"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import CredentialsSection from "./CredentialsSection";
import ProjectsSection from "./ProjectsSection";
import AboutSection from "./AboutSection";
import ContactFooter from "./ContactFooter";

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioClient() {
  const lenisRef = useRef<Lenis | null>(null);
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const timer = setTimeout(() => {
      setLoaderDone(true);
    }, 260);

    const ctx = gsap.context(() => {
      // Hero intro text entrance
      gsap.from("[data-hero-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.12,
      });

      // Hero background parallax & copy fade on scroll (matching reference HTML)
      const heroSection = document.getElementById("top");
      const heroBg = heroSection?.querySelector("[data-bg]");
      const heroCopy = heroSection?.querySelector("[data-copy]");

      if (heroSection && heroBg) {
        gsap.to(heroBg, {
          yPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (heroSection && heroCopy) {
        gsap.to(heroCopy, {
          y: -80,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "55% top",
            scrub: true,
          },
        });
      }

      // Section scroll reveals with per-element delay support
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const delay = parseFloat(el.dataset.revealDelay || "0");
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          delay,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    });

    return () => {
      clearTimeout(timer);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((targetId: string) => {
    const el = document.querySelector(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      {/* Pixel Loading Curtain */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[100] bg-paper flex flex-col items-center justify-center transition-opacity duration-300 ease-[steps(4)] pointer-events-none ${
          loaderDone ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className="px-frame px-corners"
          style={{ "--bw": "3px" } as React.CSSProperties}
        >
          <div className="px-corners bg-paper px-5 py-3 flex items-center gap-3">
            <span className="size-3 bg-grass animate-pulse" />
            <span className="font-pixel text-[24px] text-ink leading-none">
              loading world...
            </span>
          </div>
        </div>
      </div>

      <Navbar onNavigate={handleNavigate} />

      <main>
        <HeroSection onNavigate={handleNavigate} />
        <CredentialsSection />
        <ProjectsSection />
        <AboutSection />
        <ContactFooter onNavigate={handleNavigate} />
      </main>
    </>
  );
}
