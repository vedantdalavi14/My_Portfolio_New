"use client";

import { useState } from "react";
import { ArrowUpRight, Award, BrainCircuit, X } from "lucide-react";
import { CREDENTIALS, PROFILE, type CredentialCard } from "@/data/portfolio";

export default function CredentialsSection() {
  const [selected, setSelected] = useState<CredentialCard | null>(null);

  return (
    <section id="certifications" className="bg-paper py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2
            data-reveal="true"
            className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
          >
            certifications.
          </h2>
          <p
            data-reveal="true"
            data-reveal-delay="0.08"
            className="max-w-[46ch] text-[17px] leading-[1.6] text-ink-soft md:text-[18px]"
          >
            verified harvard cs50 credentials across computer science
            fundamentals, python engineering, and artificial intelligence.
          </p>
        </div>

        <div className="mt-8 md:mt-10">
          <h3 data-reveal="true" className="[&_span]:leading-[1.25]">
            <span
              className="px-frame px-corners inline-block"
              style={{ "--bw": "2px" } as React.CSSProperties}
            >
              <span className="px-corners flex flex-wrap items-center gap-2 px-3 py-1.5 font-pixel text-[18px] leading-none bg-ink text-paper">
                <span
                  className="inline-block size-2 bg-grass"
                  aria-hidden="true"
                />
                <span>harvard / edx cs50 series · view profile on</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/partner -my-1 inline-flex items-center gap-1 bg-paper px-2 py-1 text-ink underline decoration-2 underline-offset-[3px] transition-colors duration-150 ease-[steps(2)] hover:bg-grass hover:text-paper"
                >
                  <span>linkedin</span>
                  <ArrowUpRight className="w-[15px] h-[15px] stroke-[2.5] transition-transform duration-150 ease-[steps(2)] group-hover/partner:translate-x-0.5 group-hover/partner:-translate-y-0.5" />
                </a>
              </span>
            </span>
          </h3>

          {/* Balanced 3-per-row Grid */}
          <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CREDENTIALS.map((item, idx) => {
              return (
                <li
                  key={item.id}
                  data-reveal="true"
                  data-reveal-delay={(idx * 0.08).toFixed(2)}
                  className="group flex"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="px-frame px-corners w-full text-left transition-transform duration-150 ease-[steps(2)] group-hover:-translate-y-1.5 cursor-pointer block"
                    style={{ "--bw": "3px" } as React.CSSProperties}
                  >
                    <div className="px-corners overflow-hidden flex h-full flex-col justify-between bg-paper-2 p-5 md:p-6">
                      <div>
                        {/* Header badge + year */}
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border-2 border-ink bg-paper font-pixel text-[17px] leading-none text-grass">
                            <Award className="w-3.5 h-3.5" />
                            <span>{item.badge}</span>
                          </span>
                          <span className="px-2.5 py-1 bg-ink text-paper font-pixel text-[17px] leading-none">
                            {item.year}
                          </span>
                        </div>

                        {/* Uniform 16:10 Certificate Preview Slot */}
                        <div className="mb-5 border-2 border-ink bg-paper overflow-hidden aspect-[16/10] flex items-center justify-center p-2.5">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              className="h-full w-full object-contain transition-transform duration-200 ease-[steps(2)] group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-paper via-paper-2 to-sky/30 border border-ink/20 p-4 text-center transition-transform duration-200 ease-[steps(2)] group-hover:scale-[1.03]">
                              <span className="flex size-11 items-center justify-center bg-ink text-paper mb-2.5">
                                <BrainCircuit className="w-6 h-6 text-grass" />
                              </span>
                              <p className="font-pixel text-[24px] leading-none text-ink">
                                HARVARD · CS50 AI
                              </p>
                              <p className="mt-1.5 text-[11px] font-mono-tech text-ink-soft">
                                search · optimization · ml · neural nets
                              </p>
                            </div>
                          )}
                        </div>

                        <h4 className="font-pixel text-[30px] leading-[0.95] text-ink">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-[15px] font-medium leading-snug text-ink-soft">
                          {item.subtitle}
                        </p>
                        <p className="mt-3 text-[14px] leading-relaxed text-ink/85">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t-[3px] border-ink/20 pt-3 font-pixel text-[19px] leading-none text-ink group-hover:text-grass transition-colors">
                        <span>
                          {item.certificateUrl
                            ? "view certificate"
                            : "view coursework"}
                        </span>
                        <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-150 ease-[steps(2)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Certificate Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-ink/75 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="px-frame px-corners max-w-2xl w-full"
            style={{ "--bw": "3px" } as React.CSSProperties}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-corners bg-paper p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4 border-b-[3px] border-ink pb-3 mb-4">
                <div>
                  <h3 className="font-pixel text-[34px] text-ink leading-none">
                    {selected.title}
                  </h3>
                  <p className="text-[14px] text-ink-soft mt-1">
                    {selected.subtitle} · {selected.year}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="close certificate"
                  onClick={() => setSelected(null)}
                  className="flex size-9 items-center justify-center bg-ink text-paper cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {selected.image ? (
                <div
                  className="px-frame px-corners mb-4"
                  style={{ "--bw": "2px" } as React.CSSProperties}
                >
                  <div className="px-corners bg-paper-2 p-2">
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="w-full max-h-[54vh] object-contain mx-auto"
                    />
                  </div>
                </div>
              ) : (
                <div
                  className="px-frame px-corners mb-4"
                  style={{ "--bw": "2px" } as React.CSSProperties}
                >
                  <div className="px-corners bg-paper-2 p-8 text-center">
                    <span className="inline-flex size-12 items-center justify-center bg-ink text-paper mb-3">
                      <BrainCircuit className="w-6 h-6 text-grass" />
                    </span>
                    <p className="font-pixel text-[30px] leading-none text-ink">
                      CS50: Introduction to Artificial Intelligence with Python
                    </p>
                    <p className="mt-2 text-[13px] font-mono-tech text-ink-soft">
                      Harvard University / edX · 2025
                    </p>
                  </div>
                </div>
              )}

              <p className="text-[15px] leading-relaxed text-ink mb-5">
                {selected.description}
              </p>

              <div className="flex flex-wrap justify-end gap-3">
                {selected.certificateUrl && (
                  <a
                    href={selected.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1"
                  >
                    <span className="px-corners-2 flex items-center gap-2 px-4 py-2.5 font-pixel text-[20px] leading-none bg-grass text-paper">
                      <span>verify on harvard</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 cursor-pointer"
                >
                  <span className="px-corners-2 flex items-center px-4 py-2.5 font-pixel text-[20px] leading-none bg-paper-2 text-ink">
                    close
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
