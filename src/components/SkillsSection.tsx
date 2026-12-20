"use client";

import { SKILL_GROUPS } from "@/data/portfolio";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2
            data-reveal="true"
            className="font-pixel text-[clamp(48px,7.5vw,108px)] leading-[0.9] text-ink"
          >
            what i build with.
          </h2>
          <p
            data-reveal="true"
            data-reveal-delay="0.08"
            className="max-w-[46ch] text-[17px] leading-[1.6] text-ink-soft md:text-[18px]"
          >
            languages, frameworks, databases and developer tooling i use across
            full-stack apps, python automation and ai projects.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-14">
          {SKILL_GROUPS.map((group, idx) => (
            <li
              key={group.id}
              data-reveal="true"
              data-reveal-delay={((idx % 3) * 0.06).toFixed(2)}
              className="flex"
            >
              <div
                className="px-frame px-corners w-full"
                style={{ "--bw": "3px" } as React.CSSProperties}
              >
                <div className="px-corners h-full overflow-hidden bg-paper-2 p-5 md:p-6">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-block size-2.5 bg-grass shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-pixel text-[28px] leading-none text-ink">
                      {group.title}
                    </h3>
                  </div>

                  <div className="my-4 h-[3px] bg-ink" aria-hidden="true" />

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span
                          className="px-frame px-corners inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-0.5"
                          style={{ "--bw": "2px" } as React.CSSProperties}
                        >
                          <span className="px-corners block bg-paper px-3 py-1.5 font-pixel text-[18px] leading-none text-ink hover:bg-ink hover:text-paper transition-colors duration-150 ease-[steps(2)]">
                            {item}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
