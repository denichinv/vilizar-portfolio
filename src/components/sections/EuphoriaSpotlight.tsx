"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { Languages, LoaderCircle, Play, Rows3 } from "lucide-react";

import EuphoriaPreview, {
  type DemoLanguage,
  type PreviewState,
} from "@/components/sections/EuphoriaPreview";

const steps = [
  {
    id: "studio",
    label: "The studio",
    description:
      "I gave the studio one site for Pilates Reformer and XBODY EMS, with a dedicated section for each service.",
    section: "about",
  },
  {
    id: "languages",
    label: "Two languages",
    description:
      "I used the same React components for Bulgarian and English. The copy comes from a separate dictionary for each language, so both versions share one layout.",
    section: "hero",
  },
  {
    id: "enquiry",
    label: "The enquiry",
    description:
      "I built the form so visitors can ask a question or request a session directly from the site.",
    section: "contact",
  },
] as const;

export default function EuphoriaSpotlight() {
  const headingId = useId();
  const previewId = useId();
  const preview = useRef<HTMLDivElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const [step, setStep] = useState<(typeof steps)[number]>(steps[0]);
  const [language, setLanguage] = useState<DemoLanguage>("en");

  const [demoState, setDemoState] = useState<PreviewState>("idle");
  const [frameSrc, setFrameSrc] = useState("");

  function openDemo() {
    if (demoState === "loading") return;

    if (demoState !== "ready") {
      setFrameSrc(`/demos/euphoria/index.html?${new URLSearchParams({
        language,
        section: step.section,
      })}`);
      setDemoState("loading");
    }

    preview.current?.scrollIntoView({ block: "nearest" });
    if (demoState === "ready") preview.current?.querySelector("iframe")?.focus();
  }

  function closeDemo() {
    setDemoState("idle");
    startButton.current?.focus({ preventScroll: true });
    startButton.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <section
      id="work"
      aria-labelledby={headingId}
      className="scroll-mt-16 border-b border-[color:var(--border)] px-6 py-10 sm:py-12 md:px-8 xl:px-14"
    >
      <div className="mx-auto max-w-[96rem]">
        <p className="text-base text-[color:var(--text-muted)] sm:text-lg">Client project</p>
        <h2
          id={headingId}
          className="mt-3 text-[clamp(2.4rem,4.4vw,4.75rem)] tracking-[-0.035em]"
        >
          Euphoria Wellness Studio
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          I built a bilingual site for a wellness studio in Bulgaria, bringing its
          Pilates Reformer, XBODY EMS and Shape Space services together.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <button
            ref={startButton}
            type="button"
            aria-controls={previewId}
            aria-disabled={demoState === "loading"}
            onClick={openDemo}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[color:var(--accent)] px-5 text-black hover:brightness-95 aria-disabled:cursor-wait"
          >
            {demoState === "loading" ? (
              <LoaderCircle size={17} className="motion-safe:animate-spin" aria-hidden="true" />
            ) : (
              <Play size={17} aria-hidden="true" />
            )}
            <span className="text-sm font-semibold">
              {demoState === "loading" ? "Loading demo…" : demoState === "ready" ? "Go to demo" : demoState === "error" ? "Retry demo" : "Try it now"}
            </span>
          </button>
          <Link
            href="/projects/euphoria-wellness"
            className="inline-flex min-h-11 items-center rounded-sm text-sm font-medium text-[color:var(--text-heading)] hover:text-[color:var(--accent)]"
          >
            Read the case study <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>

        <div className="mt-8 grid items-start gap-7 lg:mt-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-10">
          <ol aria-label="Explore the Euphoria project">
            {steps.map((item, index) => {
              const { id, label, description } = item;
              const active = step.id === id;
              return (
                <li
                  key={id}
                  className="relative pl-10 pb-5 last:pb-0 lg:pl-12"
                >
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[1.375rem] left-[0.625rem] h-full border-l border-white/30"
                    />
                  )}
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-controls={previewId}
                    onClick={() => setStep(item)}
                    className={`group inline-flex min-h-11 cursor-pointer items-center rounded-sm text-left ${active ? "text-[color:var(--accent)]" : "text-[color:var(--text-heading)] hover:text-[color:var(--accent)]"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-[1.375rem] left-0 size-[1.3125rem] -translate-y-1/2 rounded-full border-2 ${active ? "border-[color:var(--accent)] bg-[color:var(--accent)]" : "border-white/45 bg-[color:var(--bg)] group-hover:border-[color:var(--accent)]"}`}
                    />
                    <span className="[font-family:var(--font-heading)] text-2xl leading-tight lg:text-3xl">
                      {label}
                    </span>
                  </button>
                  <div className="pt-1 lg:pt-2">
                    <p className={`max-w-[26rem] leading-relaxed ${active ? "" : "lg:opacity-75"}`}>
                      {description}
                    </p>
                    {id !== "enquiry" && (
                      <div className="mt-4 w-fit max-w-full rounded-2xl border border-[color:var(--accent)]/40 bg-[#12241e] px-4 py-3 text-[color:var(--text-heading)] shadow-[0_12px_32px_#0008]">
                        {id === "studio" && (
                          <>
                            <div className="flex items-center gap-2 text-xs font-medium text-[color:var(--accent)]">
                              <Rows3 size={15} aria-hidden="true" /> Studio services
                            </div>
                            <ul className="mt-2 flex flex-wrap gap-2 text-sm">
                              {["Pilates Reformer", "XBODY EMS", "Shape Space"].map((service) => (
                                <li key={service} className="rounded-md bg-black/30 px-2 py-1">
                                  {service}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                        {id === "languages" && (
                          <div role="group" aria-label="Preview language">
                            <p className="flex items-center gap-2 text-xs font-medium text-[color:var(--accent)]">
                              <Languages size={15} aria-hidden="true" /> Preview language
                            </p>
                            <div className="mt-2 inline-flex rounded-full border border-white/25">
                              {(["bg", "en"] as const).map((option) => (
                                <button
                                  key={option}
                                  type="button"
                                  aria-label={option === "bg" ? "Bulgarian" : "English"}
                                  aria-pressed={language === option}
                                  aria-controls={previewId}
                                  onClick={() => {
                                    setStep(item);
                                    setLanguage(option);
                                  }}
                                  className={`min-h-10 min-w-16 cursor-pointer px-4 first:rounded-l-full last:rounded-r-full ${language === option ? "bg-[color:var(--accent)] text-black" : "hover:bg-white/10"}`}
                                >
                                  <span className="text-sm font-semibold uppercase">{option}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <div ref={preview} className="mx-auto w-full min-w-0 scroll-mt-20 lg:max-w-[54rem]">
            <EuphoriaPreview
              id={previewId}
              language={language}
              section={step.section}
              state={demoState}
              frameSrc={frameSrc}
              onStateChange={setDemoState}
              onClose={closeDemo}
              onLanguageChange={setLanguage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
