"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onNavigate: (targetId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 40) {
        setHidden(false);
      } else if (currentY > lastY + 8) {
        setHidden(true);
        setMobileOpen(false);
      } else if (currentY < lastY - 8) {
        setHidden(false);
      }
      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: "home", href: "#top" },
    { label: "about", href: "#about" },
    { label: "experience", href: "#experience" },
    { label: "projects", href: "#projects" },
    { label: "skills", href: "#skills" },
    { label: "certs", href: "#certifications" },
  ];

  const handleNav = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-3 z-50 px-4 transition-transform duration-300 ease-[steps(4)] md:top-4 md:px-8 ${
          hidden ? "-translate-y-[140%]" : "translate-y-0"
        }`}
      >
        <nav
          className="px-frame px-corners-2 mx-auto max-w-[1240px]"
          aria-label="main"
        >
          <div className="px-corners-2 flex items-center justify-between gap-3 bg-paper py-2 pr-2 pl-4">
            {/* 16x16 Pixel Theme Logo + Brand */}
            <button
              type="button"
              onClick={() => handleNav("#top")}
              className="flex items-center gap-2.5 font-pixel text-[26px] leading-none text-ink cursor-pointer shrink-0"
            >
              <img
                src="/favicon.svg"
                alt=""
                aria-hidden="true"
                className="size-7 shrink-0 pixelated"
              />
              <span>{PROFILE.brandName}</span>
            </button>

            {/* Desktop links */}
            <ul className="hidden items-center gap-0.5 md:flex">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.href)}
                    className="block px-2.5 lg:px-3 py-2 font-pixel text-[20px] lg:text-[22px] leading-none text-ink transition-colors duration-150 ease-[steps(2)] hover:bg-ink hover:text-paper cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Desktop Contact CTA */}
            <div className="hidden md:block shrink-0">
              <button
                type="button"
                onClick={() => handleNav("#contact")}
                className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0 cursor-pointer"
              >
                <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-grass text-paper">
                  <span>say hi</span>
                  <span className="transition-transform duration-200 ease-[steps(2)] group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </span>
              </button>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "close menu" : "open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex size-11 items-center justify-center bg-ink text-paper md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-[22px] h-[22px] stroke-[2.5]" />
              ) : (
                <Menu className="w-[22px] h-[22px] stroke-[2.5]" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Pixel Clip-Path Mobile Menu */}
      <div
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 bg-paper transition-[clip-path] duration-300 ease-[steps(6)] md:hidden ${
          mobileOpen
            ? "pointer-events-auto [clip-path:inset(0_0_0_0)]"
            : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="flex h-full flex-col justify-center gap-1.5 px-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => handleNav(item.href)}
                className="block py-1.5 font-pixel text-[48px] sm:text-[56px] leading-none text-ink active:text-grass cursor-pointer"
              >
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => handleNav("#contact")}
              className="block py-1.5 font-pixel text-[48px] sm:text-[56px] leading-none text-grass active:text-ink cursor-pointer"
            >
              say hi
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}
