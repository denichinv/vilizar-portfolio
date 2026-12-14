"use client";

import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { Languages, LoaderCircle, Play, Rows3 } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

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

function useSideReveal(
  target: RefObject<HTMLElement | null>,
  distance: number,
  paused: boolean,
) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 0.98", "start 0.54"],
  });
  const easedProgress = useSpring(scrollYProgress, { duration: 850, bounce: 0 });
  const x = useTransform(easedProgress, [0, 1], [distance, 0]);
  const opacity = useTransform(easedProgress, [0, 1], [0.2, 1]);

  return paused ? undefined : { x, opacity };
}

function DetailCard({
  distance,
  paused,
  children,
}: {
  distance: number;
  paused: boolean;
  children: ReactNode;
}) {
  const card = useRef<HTMLDivElement>(null);
  const reveal = useSideReveal(card, distance, paused);

  return (
    <div ref={card} className="mt-4">
      <motion.div
        data-euphoria-detail
        data-euphoria-reveal
        style={reveal}
        className="w-fit max-w-full rounded-2xl border border-[color:var(--accent)]/40 bg-[#12241e] px-4 py-3 text-[color:var(--text-heading)] shadow-[0_12px_32px_#0008]"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function EuphoriaSpotlight() {
  const headingId = useId();
  const previewId = useId();
  const story = useRef<HTMLOListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const lastScrollStep = useRef<(typeof steps)[number] | null>(null);
  const [step, setStep] = useState<(typeof steps)[number]>(steps[0]);
  const [language, setLanguage] = useState<DemoLanguage>("en");
  const [demoState, setDemoState] = useState<PreviewState>("idle");
  const [frameSrc, setFrameSrc] = useState("");
  const busy = demoState === "loading" || demoState === "ready";
  const previewReveal = useSideReveal(preview, 224, busy);

  useEffect(() => {
    const list = story.current;
    if (!list) return;

    const canAnimate = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const markers = steps.map(({ id }) =>
      list.querySelector<HTMLElement>(`[data-euphoria-beat="${id}"]`),
    );
    let frame = 0;

    function syncStory() {
      frame = 0;
      if (!canAnimate.matches) return;

      const readingLine = window.innerHeight * 0.56;
      const index = markers.findLastIndex((marker) =>
        marker ? marker.getBoundingClientRect().top <= readingLine : false,
      );
      const nextStep = steps[Math.max(index, 0)];
      if (lastScrollStep.current === nextStep) return;

      lastScrollStep.current = nextStep;
      if (!busy) setStep(nextStep);
    }

    function scheduleSync() {
      if (!frame) frame = window.requestAnimationFrame(syncStory);
    }

    scheduleSync();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    canAnimate.addEventListener("change", scheduleSync);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      canAnimate.removeEventListener("change", scheduleSync);
    };
  }, [busy]);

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
      className="scroll-mt-16 overflow-x-clip border-b border-[color:var(--border)] px-6 py-10 sm:py-12 md:px-8 xl:px-14"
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
          <ol ref={story} aria-label="Explore the Euphoria project">
            {steps.map((item, index) => {
              const { id, label, description } = item;
              const active = step.id === id;
              // End the sticky frame near the last step's reading line.
              // The final row reserves the part of the frame below that line.
              return (
                <li
                  key={id}
                  data-euphoria-beat={id}
                  className="relative pl-10 pb-5 last:pb-0 lg:pl-12 motion-safe:lg:min-h-[36svh] motion-safe:lg:last:min-h-[calc(min(70svh,44rem)-56svh+11rem)]"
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
                    <p className={`max-w-[26rem] leading-relaxed motion-safe:lg:transition-opacity motion-safe:lg:duration-300 ${active ? "" : "motion-safe:lg:opacity-75"}`}>
                      {description}
                    </p>
                    {id !== "enquiry" && (
                      <DetailCard distance={index % 2 === 0 ? -176 : 176} paused={busy}>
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
                                  <span
                                    className="text-sm font-semibold uppercase"
                                  >
                                    {option}
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </DetailCard>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <div ref={preview} className="mx-auto w-full min-w-0 scroll-mt-20 lg:max-w-[54rem] motion-safe:lg:sticky motion-safe:lg:top-20">
            <motion.div data-euphoria-reveal style={previewReveal}>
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
