"use client";

import { useState } from "react";
import { Download, Eye } from "lucide-react";
import { PROFILE, RIGHT_NOW } from "@/data/portfolio";
import PdfModal from "./PdfModal";

export default function AboutSection() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
          {/* Left Bio (7 columns) - based on Vedant_Resume.pdf */}
          <div className="md:col-span-7">
            <h2
              data-reveal="true"
              className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
            >
              a bit about me
            </h2>
            <div
              data-reveal="true"
              className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center md:mt-10 md:gap-6"
            >
              <div
                className="px-frame px-corners shrink-0 self-start"
                style={{ "--bw": "3px" } as React.CSSProperties}
              >
                <div className="px-corners size-[112px] overflow-hidden bg-paper-2 md:size-[128px]">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.fullName}
                    className="pixelated h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="max-w-[30ch] text-[21px] leading-snug font-medium text-ink md:text-[25px]">
                i&apos;m vedant, a computer science student and software &amp;
                full-stack developer with hands-on web and mobile app experience.
              </p>
            </div>
            <p
              data-reveal="true"
              data-reveal-delay="0.06"
              className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-ink-soft md:text-[19px]"
            >
              i build real-world projects using python, react, node.js, react
              native (expo), and modern databases like postgresql, mongodb,
              firebase, and supabase. during my internship at borngenius, i
              worked across feature development, debugging, api integration, aws
              deployment, and performance optimization.
            </p>
            <p
              data-reveal="true"
              data-reveal-delay="0.12"
              className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-ink-soft md:text-[19px]"
            >
              i&apos;m passionate about creating scalable, user-friendly
              software solutions and continuously learning new technologies.
            </p>
          </div>

          {/* Right Card: Right Now + My Resume (Preview & Download buttons) */}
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
                      my resume
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0 cursor-pointer"
                      >
                        <span className="px-corners-2 flex items-center gap-2 px-4 py-2.5 font-pixel text-[20px] leading-none tracking-wide bg-ink text-paper">
                          <Eye className="w-[16px] h-[16px]" />
                          <span>preview resume</span>
                        </span>
                      </button>

                      <a
                        href={PROFILE.resumePdf}
                        download={PROFILE.resumeFileName}
                        className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0"
                      >
                        <span className="px-corners-2 flex items-center gap-2 px-4 py-2.5 font-pixel text-[20px] leading-none tracking-wide bg-grass text-paper">
                          <Download className="w-[16px] h-[16px] stroke-[2.5]" />
                          <span>download resume</span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom PDF.js Canvas Viewer */}
      <PdfModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        title="vedant dalavi · resume"
        subtitle={PROFILE.resumeFileName}
        pdfUrl={PROFILE.resumePdf}
        downloadName={PROFILE.resumeFileName}
      />
    </section>
  );
}
