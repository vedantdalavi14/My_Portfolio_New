"use client";

import { useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import {
  FEATURED_PROJECTS,
  SELECTED_PROJECTS,
  type SelectedProject,
} from "@/data/portfolio";

export default function ProjectsSection() {
  const [activeLaptop, setActiveLaptop] = useState<SelectedProject | null>(
    null
  );

  return (
    <>
      {/* Featured Builds (matching #apps layout: browser frame on top, badges + giant pixel title + text + button below) */}
      <section id="featured" className="py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <h2
            data-reveal="true"
            className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
          >
            apps &amp; tools i built
          </h2>

          <ul className="mt-10 grid gap-14 md:mt-14 lg:grid-cols-2 lg:gap-10">
            {FEATURED_PROJECTS.map((project) => (
              <li key={project.id} className="flex min-w-0 flex-col">
                <div data-reveal="true">
                  <a
                    href={project.liveUrl || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title}, ${project.domain}`}
                    className="group block transition-transform duration-200 ease-[steps(2)] hover:-translate-y-1.5"
                  >
                    <div
                      className="px-frame px-corners"
                      style={{ "--bw": "3px" } as React.CSSProperties}
                    >
                      <div className="px-corners overflow-hidden bg-paper">
                        {/* Pixel Browser Bar */}
                        <div className="flex items-center gap-2.5 bg-ink px-3 py-2 text-paper">
                          <span
                            aria-hidden="true"
                            className="size-3 shrink-0 bg-sky"
                          />
                          <span className="truncate font-pixel text-[19px] leading-none">
                            {project.domain}
                          </span>
                          <span
                            aria-hidden="true"
                            className="ml-auto flex shrink-0 gap-1.5"
                          >
                            <span className="size-3 bg-paper/35" />
                            <span className="size-3 bg-paper/35" />
                            <span className="size-3 bg-paper" />
                          </span>
                        </div>

                        {/* Screenshot Viewport */}
                        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-sky/55 to-paper-2 p-8">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="h-[74%] w-auto object-contain transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[3%] group-hover:scale-[1.04]"
                          />
                        </div>
                      </div>
                    </div>
                  </a>
                </div>

                {/* Badges, Giant Pixel Title, Description & CTA Below Browser Card */}
                <div data-reveal="true" className="mt-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-frame px-corners inline-block"
                      style={{ "--bw": "2px" } as React.CSSProperties}
                    >
                      <span className="px-corners flex items-center gap-2 px-3 py-1.5 font-pixel text-[18px] leading-none bg-ink text-paper">
                        <span
                          className="inline-block size-2 bg-grass"
                          aria-hidden="true"
                        />
                        <span>{project.roleBadge}</span>
                      </span>
                    </span>
                    {project.statBadges.map((badge) => (
                      <span
                        key={badge}
                        className="px-frame px-corners inline-block"
                        style={{ "--bw": "2px" } as React.CSSProperties}
                      >
                        <span className="px-corners flex items-center gap-2 px-3 py-1.5 font-pixel text-[18px] leading-none bg-paper text-ink">
                          {badge}
                        </span>
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-4 -ml-[0.04em] font-pixel text-[clamp(54px,7vw,92px)] leading-[0.82] text-ink">
                    {project.title}
                  </h3>
                </div>

                <p
                  data-reveal="true"
                  className="mt-4 max-w-[44ch] text-[17px] leading-[1.5] text-ink lg:min-h-[3em]"
                >
                  {project.description}
                </p>

                <div data-reveal="true" className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.liveUrl || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0"
                  >
                    <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-paper text-ink">
                      <span>{project.liveUrl ? project.domain : "view on github"}</span>
                      <span className="transition-transform duration-200 ease-[steps(2)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="w-[18px] h-[18px] stroke-[2.25]" />
                      </span>
                    </span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0"
                    >
                      <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-ink text-paper">
                        <Github className="w-[17px] h-[17px]" />
                        <span>github</span>
                      </span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selected Work (matching #work layout with pixel SVG laptop base) */}
      <section id="work" className="bg-paper py-20 md:py-32">
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <h2
              data-reveal="true"
              className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
            >
              selected projects.
            </h2>
            <p
              data-reveal="true"
              className="max-w-[46ch] text-[17px] leading-[1.6] text-ink-soft md:text-[18px]"
            >
              nlp tools, restful apis and responsive web apps built with python,
              node.js, postgresql and modern frontend tooling.
            </p>
          </div>

          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-y-12">
            {SELECTED_PROJECTS.map((item, idx) => (
              <li
                key={item.id}
                data-reveal="true"
                data-reveal-delay={((idx % 3) * 0.08).toFixed(2)}
                className="min-w-0"
              >
                <button
                  type="button"
                  onClick={() => setActiveLaptop(item)}
                  className="group block w-full text-left transition-transform duration-200 ease-[steps(2)] hover:-translate-y-1.5 focus-visible:-translate-y-1.5 cursor-pointer"
                >
                  <div>
                    {/* Pixel Laptop Lid */}
                    <div className="px-lid relative mx-auto w-[88%] bg-ink px-[3%] pt-[3.4%] pb-[2.6%]">
                      <span
                        aria-hidden="true"
                        className="absolute top-[1.3%] left-1/2 size-1 -translate-x-1/2 bg-ink-soft"
                      />
                      <div className="overflow-hidden bg-paper-2">
                        <div className="flex aspect-[16/10] w-full items-center justify-center p-5">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="h-[82%] w-auto origin-center object-contain transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[3%] group-hover:scale-[1.06]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Exact Crisp Pixel SVG Laptop Base */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 200 10"
                      shapeRendering="crispEdges"
                      className="block h-auto w-full"
                    >
                      <rect x="2" y="0" width="196" height="2" fill="var(--color-ink)" />
                      <rect x="0" y="2" width="200" height="4" fill="var(--color-ink)" />
                      <rect x="2" y="6" width="196" height="2" fill="var(--color-ink)" />
                      <rect x="10" y="8" width="180" height="2" fill="var(--color-ink)" />
                      <rect x="2" y="2" width="196" height="1" fill="#eef0f1" />
                      <rect x="2" y="3" width="196" height="2" fill="#cfd3d8" />
                      <rect x="2" y="5" width="196" height="1" fill="#a6adb7" />
                      <rect x="86" y="2" width="28" height="2" fill="#a6adb7" />
                      <rect x="14" y="8" width="10" height="2" fill="var(--color-ink-soft)" />
                      <rect x="176" y="8" width="10" height="2" fill="var(--color-ink-soft)" />
                    </svg>
                  </div>

                  {/* Title + Sliding Pixel Arrow Box */}
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-pixel text-[28px] leading-none break-words text-ink md:text-[32px]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-snug text-ink-soft">
                        {item.categoryYear}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="px-corners grid size-8 shrink-0 -translate-x-2 place-items-center bg-ink text-paper opacity-0 transition-[opacity,translate] duration-200 ease-[steps(2)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                    >
                      <ArrowUpRight className="w-[18px] h-[18px] stroke-[2.25]" />
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Project Modal */}
      {activeLaptop && (
        <div
          className="fixed inset-0 z-50 bg-ink/75 flex items-center justify-center p-4"
          onClick={() => setActiveLaptop(null)}
        >
          <div
            className="px-frame px-corners max-w-lg w-full"
            style={{ "--bw": "3px" } as React.CSSProperties}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-corners bg-paper p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 border-b-[3px] border-ink pb-3 mb-4">
                <div>
                  <h3 className="font-pixel text-[34px] text-ink leading-none">
                    {activeLaptop.title}
                  </h3>
                  <p className="text-[13px] text-ink-soft mt-1">
                    {activeLaptop.categoryYear}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="close project details"
                  onClick={() => setActiveLaptop(null)}
                  className="flex size-9 items-center justify-center bg-ink text-paper cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <div
                className="px-frame px-corners mb-4"
                style={{ "--bw": "2px" } as React.CSSProperties}
              >
                <div className="px-corners bg-paper-2 p-6 flex items-center justify-center">
                  <img
                    src={activeLaptop.image}
                    alt={activeLaptop.title}
                    className="h-32 w-auto object-contain"
                  />
                </div>
              </div>

              <p className="text-[15px] text-ink leading-relaxed mb-4">
                {activeLaptop.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {activeLaptop.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-frame px-corners inline-block"
                    style={{ "--bw": "2px" } as React.CSSProperties}
                  >
                    <span className="px-corners block bg-paper px-2.5 py-1 font-pixel text-[17px] leading-none text-ink">
                      {tech.toLowerCase()}
                    </span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap justify-end gap-3">
                <a
                  href={activeLaptop.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1"
                >
                  <span className="px-corners-2 flex items-center gap-2 px-4 py-2.5 font-pixel text-[20px] leading-none bg-grass text-paper">
                    <Github className="w-4 h-4" />
                    <span>view on github</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveLaptop(null)}
                  className="px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 cursor-pointer"
                >
                  <span className="px-corners-2 block px-4 py-2.5 font-pixel text-[20px] leading-none bg-paper-2 text-ink">
                    close
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
