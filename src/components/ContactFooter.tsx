"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUp,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ContactFooterProps {
  onNavigate: (targetId: string) => void;
}

export default function ContactFooter({ onNavigate }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/send-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setFeedback("message sent! check your inbox for confirmation.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "something went wrong. try copying my email instead."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate flex min-h-[90svh] flex-col overflow-hidden bg-sky"
    >
      {/* Sunset Pixel-Art Alpine Valley Backdrop */}
      <img
        src="/images/valley-sunset.jpg"
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        className="pixelated absolute inset-0 -z-10 h-full w-full object-cover object-[50%_100%]"
      />

      {/* Exact Stepped SVG Top Edge Transition */}
      <svg
        className="absolute inset-x-0 top-0 block w-full"
        height="12"
        aria-hidden="true"
        shapeRendering="crispEdges"
      >
        <defs>
          <pattern
            id="contact-edge"
            width="48"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <rect x="0" y="0" width="48" height="4" fill="var(--color-paper)" />
            <rect x="0" y="4" width="28" height="4" fill="var(--color-paper)" />
            <rect x="0" y="8" width="12" height="4" fill="var(--color-paper)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contact-edge)" />
      </svg>

      <div className="relative mx-auto w-full max-w-[1240px] px-4 pt-24 md:px-8 md:pt-32">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-pixel text-[clamp(64px,12vw,176px)] leading-[0.88] text-ink">
            <span data-reveal="true" className="block">
              building something?
            </span>
            <span
              data-reveal="true"
              className="mt-3 inline-block md:mt-4"
            >
              <span className="px-corners-2 block bg-ink px-[0.18em] pt-[0.06em] pb-[0.12em] text-paper">
                say hi.
              </span>
            </span>
          </h2>

          {/* Contact Card */}
          <div
            data-reveal="true"
            className="mt-8 w-full max-w-[560px] md:mt-10"
          >
            <div
              className="px-frame px-corners"
              style={{ "--bw": "3px" } as React.CSSProperties}
            >
              <div className="px-corners overflow-hidden bg-paper px-5 py-6 md:px-8 md:py-7">
                {!formOpen ? (
                  <>
                    <p className="text-[18px] leading-snug font-medium text-balance text-ink md:text-[20px]">
                      send a message through the form or drop me an email. i
                      answer everything.
                    </p>

                    <div className="mt-6 flex flex-col items-center gap-4">
                      <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setFormOpen(true);
                            setStatus("idle");
                            setFeedback("");
                          }}
                          className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0 cursor-pointer"
                        >
                          <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-grass text-paper">
                            <span>send a message</span>
                            <span className="transition-transform duration-200 ease-[steps(2)] group-hover:translate-x-1">
                              <ArrowRight className="w-[18px] h-[18px] stroke-[2.5]" />
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="group px-frame px-corners-2 inline-block transition-transform duration-150 ease-[steps(2)] hover:-translate-y-1 active:translate-y-0 cursor-pointer"
                        >
                          <span className="px-corners-2 flex items-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none tracking-wide bg-ink text-paper">
                            <span className="grid">
                              <span
                                className={`col-start-1 row-start-1 ${
                                  copied ? "invisible" : ""
                                }`}
                              >
                                copy email
                              </span>
                              <span
                                className={`col-start-1 row-start-1 ${
                                  copied ? "" : "invisible"
                                }`}
                              >
                                copied!
                              </span>
                            </span>
                            <span className="transition-transform duration-200 ease-[steps(2)] group-hover:translate-x-1">
                              <Copy className="w-[18px] h-[18px] stroke-[2.25]" />
                            </span>
                          </span>
                        </button>
                      </div>

                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-[17px] font-medium break-all text-ink underline decoration-2 underline-offset-4 transition-colors duration-150 ease-[steps(2)] hover:bg-ink hover:text-paper hover:no-underline md:text-[18px]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="text-left space-y-3"
                  >
                    <div className="flex items-center justify-between border-b-[3px] border-ink pb-2 mb-2">
                      <span className="font-pixel text-[28px] text-ink leading-none">
                        send a message
                      </span>
                      <button
                        type="button"
                        aria-label="close message form"
                        onClick={() => setFormOpen(false)}
                        className="flex size-8 items-center justify-center bg-ink text-paper cursor-pointer"
                      >
                        <X className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-pixel text-[18px] leading-none text-ink mb-1.5"
                        >
                          name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="your name"
                          className="w-full border-2 border-ink bg-white px-3 py-2 text-sm text-ink focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-pixel text-[18px] leading-none text-ink mb-1.5"
                        >
                          email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full border-2 border-ink bg-white px-3 py-2 text-sm text-ink focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-pixel text-[18px] leading-none text-ink mb-1.5"
                      >
                        subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="internship / project / hello"
                        className="w-full border-2 border-ink bg-white px-3 py-2 text-sm text-ink focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-pixel text-[18px] leading-none text-ink mb-1.5"
                      >
                        message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="write your message..."
                        className="w-full border-2 border-ink bg-white px-3 py-2 text-sm text-ink focus:outline-none"
                      />
                    </div>

                    {feedback && (
                      <div
                        className={`p-2.5 border-2 border-ink text-xs font-medium ${
                          status === "success"
                            ? "bg-[#e3eed0] text-ink"
                            : "bg-[#fee2e2] text-[#991b1b]"
                        }`}
                      >
                        {feedback}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group px-frame px-corners-2 block w-full transition-transform duration-150 ease-[steps(2)] hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
                    >
                      <span className="px-corners-2 flex items-center justify-center gap-2 px-5 py-3 font-pixel text-[21px] leading-none bg-grass text-paper">
                        {status === "sending" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>send message</span>
                          </>
                        )}
                      </span>
                    </button>
                  </form>
                )}

                <div className="mt-6 h-[3px] bg-ink" aria-hidden="true" />

                <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-1 gap-y-1">
                  <li>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 py-1.5 font-pixel text-[19px] leading-none text-ink transition-colors duration-150 ease-[steps(2)] hover:bg-ink hover:text-paper"
                    >
                      <Github className="w-4 h-4 stroke-[2.25]" />
                      <span>github</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 py-1.5 font-pixel text-[19px] leading-none text-ink transition-colors duration-150 ease-[steps(2)] hover:bg-ink hover:text-paper"
                    >
                      <Linkedin className="w-4 h-4 stroke-[2.25]" />
                      <span>linkedin</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 py-1.5 font-pixel text-[19px] leading-none text-ink transition-colors duration-150 ease-[steps(2)] hover:bg-ink hover:text-paper"
                    >
                      <span>leetcode</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 py-1.5 font-pixel text-[19px] leading-none text-ink transition-colors duration-150 ease-[steps(2)] hover:bg-ink hover:text-paper"
                    >
                      <span>instagram</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meadow Spacer */}
      <div className="min-h-[clamp(120px,22vh,280px)] flex-1" aria-hidden="true" />

      {/* Bottom Floating Footer Bar */}
      <footer>
        <div className="mx-auto w-full max-w-[1240px] px-4 pb-4 md:px-8 md:pb-6">
          <div
            className="px-frame px-corners"
            style={{ "--bw": "3px" } as React.CSSProperties}
          >
            <div className="px-corners overflow-hidden flex flex-wrap items-center justify-between gap-x-4 gap-y-2 bg-paper px-4 py-3">
              <p className="font-pixel text-[18px] leading-none text-ink">
                made in belagavi · 2026
              </p>
              <button
                type="button"
                onClick={() => onNavigate("#top")}
                className="inline-flex items-center gap-1.5 px-2 py-1.5 font-pixel text-[18px] leading-none text-ink transition-colors duration-150 ease-[steps(2)] hover:bg-ink hover:text-paper cursor-pointer"
              >
                <span>back to top</span>
                <ArrowUp className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
