"use client";

import { useState } from "react";
import { Download, Eye, X } from "lucide-react";
import { PROFILE, RIGHT_NOW, WHAT_I_USE } from "@/data/portfolio";

export default function AboutSection() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
          {/* Left Bio (7 columns) */}
          <div className="md:col-span-7">
            <h2
              data-reveal="true"
              className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
            >
              a bit about me
            </h2>
            <p
              data-reveal="true"
              className="mt-8 max-w-[34ch] text-[21px] leading-snug font-medium text-ink md:mt-10 md:text-[26px]"
            >
              i&apos;m vedant, a computer science undergrad from belagavi. i build
              full-stack web apps and python/ai tools.
            </p>
            <p
              data-reveal="true"
              className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft md:text-[19px]"
            >
              i started with front-end fundamentals and completed harvard&apos;s
              cs50x, cs50 python and cs50 ai — then moved into building
              peer-to-peer file sharing systems, rest apis and nlp utilities.
            </p>
            <p
              data-reveal="true"
              className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft md:text-[19px]"
            >
              i like clean code, practical engineering and shipping software
              that feels thoughtful.
            </p>

            <div data-reveal="true" className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.resumePdf}
                download="Vedant_Dalavi_Resume.pdf"
                className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0"
              >
                <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-ink text-paper">
                  <Download className="w-[17px] h-[17px]" />
                  <span>download resume</span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0 cursor-pointer"
              >
                <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-paper text-ink">
                  <Eye className="w-[17px] h-[17px]" />
                  <span>preview cv</span>
                </span>
              </button>
            </div>
          </div>

          {/* Right Status & Stack Card (5 columns) */}
          <div className="md:col-span-5 md:pt-3">
            <div data-reveal="true">
              <div
                className="px-frame px-corners"
                style={{ "--bw": "3px" } as React.CSSProperties}
              >
                <div className="px-corners overflow-hidden bg-paper-2 p-5 md:p-7">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-block size-3 bg-grass"
                      aria-hidden="true"
                    />
                    <h3 className="font-pixel text-[28px] leading-none text-ink md:text-[32px]">
                      right now
                    </h3>
                  </div>

                  <ul className="mt-5 space-y-3.5">
                    {RIGHT_NOW.map((entry) => (
                      <li
                        key={entry}
                        className="flex gap-3 text-[17px] leading-snug text-ink"
                      >
                        <span
                          className="mt-[0.45em] inline-block size-2 shrink-0 bg-ink"
                          aria-hidden="true"
                        />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 h-[3px] bg-ink" aria-hidden="true" />

                  <div className="mt-6">
                    <h3 className="font-pixel text-[28px] leading-none text-ink md:text-[32px]">
                      what i use
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {WHAT_I_USE.map((tech) => (
                        <li key={tech}>
                          <span
                            className="px-frame px-corners inline-block"
                            style={{ "--bw": "2px" } as React.CSSProperties}
                          >
                            <span className="px-corners flex items-center gap-2 px-3 py-1.5 font-pixel text-[18px] leading-none bg-paper text-ink">
                              {tech}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/75 flex items-center justify-center p-4"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="px-frame px-corners max-w-3xl w-full"
            style={{ "--bw": "3px" } as React.CSSProperties}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-corners bg-paper p-5">
              <div className="flex items-center justify-between border-b-[3px] border-ink pb-3 mb-4">
                <h3 className="font-pixel text-[34px] text-ink leading-none">
                  vedant dalavi · resume
                </h3>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.resumePdf}
                    download="Vedant_Dalavi_Resume.pdf"
                    className="px-frame px-corners-2 inline-block"
                    style={{ "--bw": "2px" } as React.CSSProperties}
                  >
                    <span className="px-corners-2 flex items-center gap-1.5 px-3 py-1.5 font-pixel text-[18px] leading-none bg-grass text-paper">
                      <Download className="w-3.5 h-3.5" />
                      <span>pdf</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    aria-label="close resume preview"
                    onClick={() => setResumeOpen(false)}
                    className="flex size-9 items-center justify-center bg-ink text-paper cursor-pointer"
                  >
                    <X className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
              <div
                className="px-frame px-corners max-h-[72vh] overflow-y-auto"
                style={{ "--bw": "2px" } as React.CSSProperties}
              >
                <div className="px-corners bg-paper-2 p-2">
                  <img
                    src={PROFILE.resumePreview}
                    alt="Vedant Dalavi Resume"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
