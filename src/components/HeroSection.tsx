"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import VoxelHeroCharacter from "./VoxelHeroCharacter";

interface HeroSectionProps {
  onNavigate: (targetId: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-sky"
      aria-label="intro"
    >
      {/* Daytime Pixel-Art Alpine Valley Backdrop */}
      <img
        data-bg="true"
        src="/images/valley-day.jpg?v=2"
        alt=""
        draggable={false}
        className="pixelated absolute inset-0 h-full w-full object-cover object-[50%_100%]"
      />

      {/* Centered Hero Copy */}
      <div data-copy="true" className="relative z-10 pt-[clamp(112px,19vh,200px)]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center px-4 text-center md:px-8">
          <h1
            data-hero-reveal
            className="font-pixel text-[clamp(68px,12.5vw,184px)] leading-[0.85] text-ink"
          >
            {PROFILE.heroHeading}
          </h1>
          <p
            data-hero-reveal
            className="mt-5 max-w-[32ch] text-[clamp(18px,1.9vw,24px)] leading-snug font-medium text-ink"
          >
            {PROFILE.heroSubheading}
          </p>

          <div
            data-hero-reveal
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            <button
              type="button"
              onClick={() => onNavigate("#projects")}
              className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0 cursor-pointer"
            >
              <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-ink text-paper">
                <span>see my work</span>
                <span className="transition-transform duration-200 ease-[steps(2)] group-hover:translate-y-0.5">
                  <ArrowDown className="w-[18px] h-[18px] stroke-[2.5]" />
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("#contact")}
              className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0 cursor-pointer"
            >
              <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-paper text-ink">
                <span>say hi</span>
                <span className="transition-transform duration-200 ease-[steps(2)] group-hover:translate-x-1">
                  <ArrowRight className="w-[18px] h-[18px] stroke-[2.5]" />
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 1/3x Pixelated Three.js Voxel Character on the Meadow */}
      <div className="relative z-10 mt-auto pt-10" style={{ paddingBottom: "60px" }}>
        <VoxelHeroCharacter />
      </div>

      {/* Bottom 48px Dithered Pixel Grass-to-Paper Edge */}
      <svg
        aria-hidden="true"
        shapeRendering="crispEdges"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 block w-full"
        height="48"
      >
        <defs>
          <pattern
            id="hero-dither-paper"
            width="24"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            {/* Sparse top pixels */}
            <rect x="0" y="6" width="6" height="6" fill="var(--color-paper)" />
            <rect x="12" y="12" width="6" height="6" fill="var(--color-paper)" />
            {/* Mid checkerboard dither */}
            <rect x="0" y="18" width="6" height="6" fill="var(--color-paper)" />
            <rect x="12" y="18" width="6" height="6" fill="var(--color-paper)" />
            <rect x="6" y="24" width="6" height="6" fill="var(--color-paper)" />
            <rect x="18" y="24" width="6" height="6" fill="var(--color-paper)" />
            <rect x="0" y="30" width="12" height="6" fill="var(--color-paper)" />
            <rect x="18" y="30" width="6" height="6" fill="var(--color-paper)" />
            {/* Solid bottom paper band */}
            <rect x="0" y="36" width="24" height="12" fill="var(--color-paper)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dither-paper)" />
      </svg>
    </section>
  );
}
