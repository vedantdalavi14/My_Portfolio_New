"use client";

import { useState } from "react";
import { ArrowUpRight, Award, Briefcase, FileCheck2 } from "lucide-react";
import { EXPERIENCE, type ExperienceCertificate } from "@/data/portfolio";
import PdfModal from "./PdfModal";

export default function ExperienceSection() {
  const [activeDoc, setActiveDoc] = useState<ExperienceCertificate | null>(
    null
  );

  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2
            data-reveal="true"
            className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
          >
            experience.
          </h2>
          <p
            data-reveal="true"
            data-reveal-delay="0.08"
            className="max-w-[46ch] text-[17px] leading-[1.6] text-ink-soft md:text-[18px]"
          >
            production engineering work across mobile apps, full-stack web
            systems, apis and cloud deployments.
          </p>
        </div>

        <div className="mt-10 space-y-8 md:mt-14">
          {EXPERIENCE.map((exp) => (
            <article key={exp.id} data-reveal="true">
              <div
                className="px-frame px-corners"
                style={{ "--bw": "3px" } as React.CSSProperties}
              >
                <div className="px-corners bg-paper-2 p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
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
                          <span>{exp.company}</span>
                        </span>
                      </span>

                      <span
                        className="px-frame px-corners inline-block"
                        style={{ "--bw": "2px" } as React.CSSProperties}
                      >
                        <span className="px-corners flex items-center gap-1.5 px-3 py-1.5 font-pixel text-[18px] leading-none bg-paper text-ink">
                          <Briefcase className="w-3.5 h-3.5 text-grass" />
                          <span>{exp.period}</span>
                        </span>
                      </span>

                      <span
                        className="px-frame px-corners inline-block"
                        style={{ "--bw": "2px" } as React.CSSProperties}
                      >
                        <span className="px-corners px-3 py-1.5 font-pixel text-[18px] leading-none bg-paper text-ink-soft block">
                          {exp.location}
                        </span>
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 font-pixel text-[clamp(36px,4.5vw,56px)] leading-[0.9] text-ink">
                    {exp.role}
                  </h3>
                  <p className="mt-1.5 text-[15px] font-medium text-ink-soft">
                    {exp.legalEntity}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-[16px] md:text-[17px] leading-relaxed text-ink"
                      >
                        <span
                          className="mt-[0.55em] inline-block size-2 shrink-0 bg-grass"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-frame px-corners inline-block"
                        style={{ "--bw": "2px" } as React.CSSProperties}
                      >
                        <span className="px-corners block bg-paper px-2.5 py-1 font-pixel text-[17px] leading-none text-ink">
                          {tech}
                        </span>
                      </span>
                    ))}
                  </div>

                  <div className="my-7 h-[3px] bg-ink" aria-hidden="true" />

                  <div>
                    <p className="font-pixel text-[24px] leading-none text-ink mb-4">
                      verified internship documents
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {exp.certificates.map((doc) => (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setActiveDoc(doc)}
                          className="group text-left px-frame px-corners transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 cursor-pointer block w-full"
                          style={{ "--bw": "2px" } as React.CSSProperties}
                        >
                          <div className="px-corners bg-paper p-4 sm:p-5 h-full flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2.5">
                                <span className="inline-flex items-center gap-1.5 font-pixel text-[17px] leading-none text-grass">
                                  {doc.id === "internship-certificate" ? (
                                    <FileCheck2 className="w-4 h-4" />
                                  ) : (
                                    <Award className="w-4 h-4" />
                                  )}
                                  <span>official pdf</span>
                                </span>
                                <span className="font-pixel text-[16px] leading-none text-ink-soft">
                                  {doc.date}
                                </span>
                              </div>

                              <h4 className="font-pixel text-[26px] leading-none text-ink">
                                {doc.title}
                              </h4>
                              <p className="mt-1 text-[13px] font-medium text-ink-soft">
                                {doc.issuedBy}
                              </p>
                              <p className="mt-2.5 text-[14px] leading-relaxed text-ink/85">
                                {doc.summary}
                              </p>
                            </div>

                            <div className="mt-4 pt-2.5 border-t-2 border-ink/15 flex items-center justify-between font-pixel text-[18px] leading-none text-ink group-hover:text-grass transition-colors">
                              <span>view document</span>
                              <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Custom PDF.js Canvas Viewer */}
      <PdfModal
        open={Boolean(activeDoc)}
        onClose={() => setActiveDoc(null)}
        title={activeDoc?.title ?? ""}
        subtitle={
          activeDoc ? `${activeDoc.issuedBy} · ${activeDoc.date}` : undefined
        }
        pdfUrl={activeDoc?.pdfUrl ?? ""}
      />
    </section>
  );
}
