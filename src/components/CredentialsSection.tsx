"use client";

import { useState } from "react";
import { ArrowUpRight, Award, GraduationCap, X } from "lucide-react";
import { CREDENTIALS, PROFILE, type CredentialCard } from "@/data/portfolio";

export default function CredentialsSection() {
  const [selected, setSelected] = useState<CredentialCard | null>(null);

  return (
    <section id="credentials" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <h2
          data-reveal="true"
          className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
        >
          credentials &amp; study
        </h2>

        <div className="mt-10 md:mt-14">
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
                <span>b.e. cse &amp; harvard cs50 series · view profile on</span>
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

          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 md:mt-5">
            {CREDENTIALS.map((item, idx) => {
              const clickable = Boolean(item.image || item.certificateUrl);
              return (
                <li
                  key={item.id}
                  data-reveal="true"
                  data-reveal-delay={(idx * 0.05).toFixed(2)}
                  className="group"
                >
                  <div
                    onClick={() => clickable && setSelected(item)}
                    role={clickable ? "button" : undefined}
                    tabIndex={clickable ? 0 : undefined}
                    onKeyDown={(e) => {
                      if (clickable && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        setSelected(item);
                      }
                    }}
                    className={`px-frame px-corners transition-transform duration-150 ease-[steps(2)] group-hover:-translate-y-1.5 ${
                      clickable ? "cursor-pointer" : ""
                    }`}
                    style={{ "--bw": "3px" } as React.CSSProperties}
                  >
                    <div className="px-corners overflow-hidden flex flex-col justify-between bg-paper p-5 min-h-[168px]">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 font-pixel text-[17px] leading-none text-grass">
                            {item.id === "git-belagavi" ? (
                              <GraduationCap className="w-4 h-4" />
                            ) : (
                              <Award className="w-4 h-4" />
                            )}
                            <span>{item.badge}</span>
                          </span>
                          <span className="font-pixel text-[16px] leading-none text-ink-soft">
                            {item.year}
                          </span>
                        </div>
                        <h4 className="font-pixel text-[26px] leading-[0.95] text-ink">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-[14px] leading-snug text-ink-soft">
                          {item.subtitle}
                        </p>
                      </div>

                      {clickable && (
                        <div className="mt-4 flex items-center justify-between border-t-2 border-ink/15 pt-2 font-pixel text-[17px] leading-none text-ink">
                          <span>view certificate</span>
                          <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                        </div>
                      )}
                    </div>
                  </div>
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

              {selected.image && (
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
