"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckSquare,
  ExternalLink,
  FileSearch,
  Github,
  MessageSquare,
  Share2,
  Terminal,
  Workflow,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

function LaptopScreenContent({ project }: { project: ProjectItem }) {
  if (project.previewKind === "file-share-ui") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-paper p-3 text-ink transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[2%] group-hover:scale-[1.04]">
        <div className="flex items-center justify-between border-b border-ink/20 pb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 bg-grass" />
            <span className="font-pixel text-[13px] leading-none text-ink">
              snapshare · p2p room
            </span>
          </div>
          <Share2 className="w-3.5 h-3.5 text-grass" />
        </div>
        <div className="my-auto flex items-center gap-2.5">
          {project.image && (
            <div className="shrink-0 border-2 border-ink bg-paper-2 p-1.5">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-11 w-11 object-contain"
              />
            </div>
          )}
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex items-center justify-between border border-ink bg-white px-2 py-1 text-[9px] font-mono-tech">
              <span>room #ope-42</span>
              <span className="text-grass">p2p ✓</span>
            </div>
            <div className="border border-ink bg-ink px-2 py-1 text-[9px] font-mono-tech text-paper">
              <div className="flex justify-between">
                <span>bundle.zip</span>
                <span className="text-sky">24h</span>
              </div>
              <div className="mt-1 h-1 w-full bg-paper/20">
                <div className="h-full w-4/5 bg-grass" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-ink/20 pt-1 text-[9px] font-mono-tech text-ink-soft">
          <span>webrtc + supabase</span>
          <span>connected</span>
        </div>
      </div>
    );
  }

  if (project.previewKind === "resume-ui") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#141a24] p-3 text-paper transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[2%] group-hover:scale-[1.04]">
        <div className="flex items-center justify-between border-b border-paper/15 pb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 bg-sky" />
            <span className="font-pixel text-[13px] leading-none text-paper">
              spacy · resume parser
            </span>
          </div>
          <FileSearch className="w-3.5 h-3.5 text-sky" />
        </div>
        <div className="my-auto space-y-1.5">
          <div className="flex items-center justify-between bg-paper/10 px-2 py-1 text-[9px] font-mono-tech">
            <span>role match</span>
            <span className="text-grass font-semibold">92% fit ✓</span>
          </div>
          <div className="h-1.5 w-full bg-paper/15">
            <div className="h-full w-[92%] bg-grass" />
          </div>
          <div className="flex flex-wrap gap-1 pt-0.5 text-[9px] font-mono-tech">
            <span className="bg-paper/10 px-1.5 py-0.5 text-sky">python</span>
            <span className="bg-paper/10 px-1.5 py-0.5 text-paper">flask</span>
            <span className="bg-grass px-1.5 py-0.5 text-paper">nlp ✓</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-paper/15 pt-1 text-[9px] font-mono-tech text-paper/60">
          <span>spacy + regex</span>
          <span>parsed</span>
        </div>
      </div>
    );
  }

  if (project.previewKind === "csv-ui") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-paper-2 p-3 text-ink transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[2%] group-hover:scale-[1.04]">
        <div className="flex items-center justify-between border-b border-ink/20 pb-1.5">
          <span className="font-pixel text-[13px] leading-none text-ink">
            csv-cleaner · cli
          </span>
          <Terminal className="w-3.5 h-3.5 text-grass" />
        </div>
        <div className="my-auto space-y-1.5">
          <div className="border-2 border-ink bg-ink px-2 py-1 text-[9px] font-mono-tech text-paper">
            $ clean raw.csv --dedupe
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono-tech">
            <div className="border border-ink bg-white px-2 py-1">
              <span className="block text-ink-soft">nulls fixed</span>
              <span className="font-semibold text-ink">148 rows</span>
            </div>
            <div className="border border-ink bg-[#e3eed0] px-2 py-1">
              <span className="block text-grass">dupes drop</span>
              <span className="font-semibold text-ink">34 ✓</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-ink/20 pt-1 text-[9px] font-mono-tech text-ink-soft">
          <span>python + pandas</span>
          <span>exported</span>
        </div>
      </div>
    );
  }

  if (project.previewKind === "image" && project.image) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-paper via-paper-2 to-sky/30 p-5">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-[80%] w-auto object-contain transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[3%] group-hover:scale-[1.06]"
        />
      </div>
    );
  }

  if (project.previewKind === "chat-ui") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#141a24] p-3 text-paper transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[2%] group-hover:scale-[1.04]">
        <div className="flex items-center justify-between border-b border-paper/15 pb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 bg-grass" />
            <span className="font-pixel text-[13px] leading-none text-paper">
              socket.io room #general
            </span>
          </div>
          <MessageSquare className="w-3.5 h-3.5 text-sky" />
        </div>
        <div className="space-y-1.5 my-auto py-1">
          <div className="w-3/4 bg-paper/10 px-2 py-1 text-[10px] font-mono-tech">
            hey, build synced on expo!
          </div>
          <div className="ml-auto w-3/4 bg-grass px-2 py-1 text-[10px] font-mono-tech text-paper">
            delivered via express ws ✓
          </div>
          <div className="w-2/3 bg-paper/10 px-2 py-1 text-[10px] font-mono-tech text-sky">
            typing...
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-paper/15 pt-1 text-[9px] font-mono-tech text-paper/60">
          <span>react native + expo</span>
          <span>online</span>
        </div>
      </div>
    );
  }

  if (project.previewKind === "n8n-flow") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-paper-2 p-3 text-ink transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[2%] group-hover:scale-[1.04]">
        <div className="flex items-center justify-between border-b border-ink/20 pb-1.5">
          <span className="font-pixel text-[13px] leading-none text-ink">
            n8n automation pipeline
          </span>
          <Workflow className="w-3.5 h-3.5 text-grass" />
        </div>
        <div className="flex items-center justify-center gap-1.5 my-auto">
          <div className="border-2 border-ink bg-white px-2 py-1.5 text-center">
            <p className="font-pixel text-[12px] leading-none">whatsapp</p>
            <p className="text-[8px] font-mono-tech text-ink-soft">trigger</p>
          </div>
          <span className="font-pixel text-[14px] text-grass">→</span>
          <div className="border-2 border-ink bg-ink text-paper px-2 py-1.5 text-center">
            <p className="font-pixel text-[12px] leading-none">gpt agent</p>
            <p className="text-[8px] font-mono-tech text-sky">intent</p>
          </div>
          <span className="font-pixel text-[14px] text-grass">→</span>
          <div className="border-2 border-ink bg-grass text-paper px-2 py-1.5 text-center">
            <p className="font-pixel text-[12px] leading-none">drive api</p>
            <p className="text-[8px] font-mono-tech text-paper/90">fetch</p>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-ink/20 pt-1 text-[9px] font-mono-tech text-ink-soft">
          <span>workflow active</span>
          <span>200 ok</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-paper p-3 text-ink transition-transform duration-300 ease-[steps(3)] group-hover:-translate-y-[2%] group-hover:scale-[1.04]">
      <div className="flex items-center justify-between border-b border-ink/20 pb-1.5">
        <span className="font-pixel text-[13px] leading-none text-ink">
          vexocore · sync board
        </span>
        <CheckSquare className="w-3.5 h-3.5 text-grass" />
      </div>
      <div className="grid grid-cols-2 gap-2 my-auto">
        <div className="border border-ink bg-paper-2 p-1.5 space-y-1">
          <p className="font-pixel text-[11px] leading-none text-ink-soft">
            in progress
          </p>
          <div className="bg-white border border-ink px-1.5 py-1 text-[9px] font-mono-tech">
            mobile expo sync
          </div>
          <div className="bg-white border border-ink px-1.5 py-1 text-[9px] font-mono-tech">
            mongo schema
          </div>
        </div>
        <div className="border border-ink bg-[#e3eed0] p-1.5 space-y-1">
          <p className="font-pixel text-[11px] leading-none text-grass">done</p>
          <div className="bg-white border border-ink px-1.5 py-1 text-[9px] font-mono-tech">
            pc web ui ✓
          </div>
          <div className="bg-white border border-ink px-1.5 py-1 text-[9px] font-mono-tech">
            rest api ✓
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-ink/20 pt-1 text-[9px] font-mono-tech text-ink-soft">
        <span>pc + mobile</span>
        <span>live</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="bg-paper py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2
            data-reveal="true"
            className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
          >
            projects i built.
          </h2>
          <p
            data-reveal="true"
            data-reveal-delay="0.08"
            className="max-w-[46ch] text-[17px] leading-[1.6] text-ink-soft md:text-[18px]"
          >
            full-stack apps, real-time messaging &amp; p2p tools, n8n ai
            workflows, and python automation. click any laptop for code &amp;
            demos.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-y-14">
          {PROJECTS.map((item, idx) => (
            <li
              key={item.id}
              data-reveal="true"
              data-reveal-delay={((idx % 3) * 0.08).toFixed(2)}
              className="min-w-0"
            >
              <button
                type="button"
                onClick={() => setActiveProject(item)}
                className="group block w-full text-left transition-transform duration-200 ease-[steps(2)] hover:-translate-y-1.5 focus-visible:-translate-y-1.5 cursor-pointer"
              >
                <div>
                  {/* Pixel Laptop Lid */}
                  <div className="px-lid relative mx-auto w-[88%] bg-ink px-[3%] pt-[3.4%] pb-[2.6%]">
                    <span
                      aria-hidden="true"
                      className="absolute top-[1.3%] left-1/2 size-1 -translate-x-1/2 bg-ink-soft"
                    />
                    <div className="overflow-hidden bg-paper-2 aspect-[16/10] w-full">
                      <LaptopScreenContent project={item} />
                    </div>
                  </div>

                  {/* Crisp Pixel SVG Laptop Base */}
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

                {/* Title + Demo/GitHub badge + Sliding Pixel Arrow */}
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-pixel text-[28px] leading-none break-words text-ink md:text-[32px]">
                        {item.title}
                      </h3>
                      {item.demoUrl && (
                        <span className="px-1.5 py-0.5 bg-grass text-paper font-pixel text-[14px] leading-none">
                          {item.demoLabel ?? "demo"}
                        </span>
                      )}
                    </div>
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

      {/* Project Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-ink/75 flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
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
                    {activeProject.title}
                  </h3>
                  <p className="text-[13px] text-ink-soft mt-1">
                    {activeProject.categoryYear}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="close project details"
                  onClick={() => setActiveProject(null)}
                  className="flex size-9 items-center justify-center bg-ink text-paper cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <div
                className="px-frame px-corners mb-4"
                style={{ "--bw": "2px" } as React.CSSProperties}
              >
                <div className="px-corners aspect-[16/10] w-full overflow-hidden bg-paper-2">
                  <LaptopScreenContent project={activeProject} />
                </div>
              </div>

              <p className="text-[15px] text-ink leading-relaxed mb-4">
                {activeProject.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {activeProject.stack.map((tech) => (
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
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1"
                  >
                    <span className="px-corners-2 flex items-center gap-2 px-4 py-2.5 font-pixel text-[20px] leading-none bg-grass text-paper">
                      <ExternalLink className="w-4 h-4" />
                      <span>{activeProject.demoLabel ?? "live demo"}</span>
                    </span>
                  </a>
                )}

                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1"
                >
                  <span className="px-corners-2 flex items-center gap-2 px-4 py-2.5 font-pixel text-[20px] leading-none bg-ink text-paper">
                    <Github className="w-4 h-4" />
                    <span>github</span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 cursor-pointer"
                >
                  <span className="px-corners-2 flex items-center gap-1.5 px-4 py-2.5 font-pixel text-[20px] leading-none bg-paper-2 text-ink">
                    <span>close</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
