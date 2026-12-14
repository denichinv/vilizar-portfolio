"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";

import heroBg from "../../../public/images/projects/euphoria-hero-bg.webp";
import heroEn from "../../../public/images/projects/euphoria-hero-en.webp";
import aboutBg from "../../../public/images/projects/euphoria-about-bg.webp";
import aboutEn from "../../../public/images/projects/euphoria-about-en.webp";
import contactBg from "../../../public/images/projects/euphoria-contact-bg.webp";
import contactEn from "../../../public/images/projects/euphoria-contact-en.webp";

const screenshots = {
  hero: { bg: heroBg, en: heroEn },
  about: { bg: aboutBg, en: aboutEn },
  contact: { bg: contactBg, en: contactEn },
};

export type DemoLanguage = "bg" | "en";
export type DemoSection = "hero" | "about" | "contact";
export type PreviewState = "idle" | "loading" | "ready" | "error";

type PreviewProps = {
  id: string;
  language: DemoLanguage;
  section: DemoSection;
  state: PreviewState;
  frameSrc: string;
  onStateChange: (state: PreviewState) => void;
  onClose: () => void;
  onLanguageChange: (language: DemoLanguage) => void;
};

export default function EuphoriaPreview({
  id,
  language,
  section,
  state,
  frameSrc,
  onStateChange,
  onClose,
  onLanguageChange,
}: PreviewProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  const frameLanguage = useRef<DemoLanguage>(language);
  const frameSection = useRef<DemoSection>(section);
  const frameId = `${id}-frame`;
  const ready = state === "ready";
  const loading = state === "loading";
  const demoMounted = loading || ready;

  useEffect(() => {
    const onMessage = (event: MessageEvent<unknown>) => {
      if (!frame.current || event.source !== frame.current.contentWindow || event.origin !== "null") return;

      if (event.data === "euphoria-demo-ready") {
        onStateChange("ready");
      }
      if (event.data === "euphoria-language-bg" || event.data === "euphoria-language-en") {
        const nextLanguage = event.data === "euphoria-language-bg" ? "bg" : "en";
        frameLanguage.current = nextLanguage;
        onLanguageChange(nextLanguage);
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onLanguageChange, onStateChange]);

  useEffect(() => {
    if (!loading) return;

    const initial = new URLSearchParams(frameSrc.split("?")[1]);
    frameLanguage.current = initial.get("language") === "en" ? "en" : "bg";
    const initialSection = initial.get("section");
    frameSection.current = initialSection === "about" || initialSection === "contact"
      ? initialSection
      : "hero";

    const timeout = window.setTimeout(() => onStateChange("error"), 12000);
    return () => window.clearTimeout(timeout);
  }, [frameSrc, loading, onStateChange]);

  useEffect(() => {
    if (!ready) return;

    if (frameLanguage.current !== language) {
      frame.current?.contentWindow?.postMessage({ language }, "*");
      frameLanguage.current = language;
    }
    if (frameSection.current !== section) {
      frame.current?.contentWindow?.postMessage({ section }, "*");
      frameSection.current = section;
    }
  }, [language, ready, section]);

  const imageAlt = {
    hero: `Euphoria Wellness Studio homepage in ${language === "bg" ? "Bulgarian" : "English"}`,
    about: "About the Euphoria Wellness Studio",
    contact: "Service enquiry form on the Euphoria Wellness Studio website",
  }[section];

  return (
    <div id={id} className="min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#151515]">
      <div className="flex min-h-12 items-center gap-3 border-b border-white/15 px-4 sm:px-5">
        <div aria-hidden="true" className="flex shrink-0 gap-1.5 sm:gap-2">
          <span className="size-2 rounded-full bg-[#ff605c] sm:size-2.5" />
          <span className="size-2 rounded-full bg-[#ffbd44] sm:size-2.5" />
          <span className="size-2 rounded-full bg-[#00ca4e] sm:size-2.5" />
        </div>
        <a
          href="https://euphoria-wellness.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the live Euphoria Wellness Studio site in a new tab"
          className="mx-auto flex min-h-8 w-full max-w-[30rem] items-center justify-between gap-2 rounded-full bg-white/[0.07] px-3 text-xs text-[color:var(--text-heading)] hover:bg-white/[0.12] sm:text-sm"
        >
          <span className="min-w-0 truncate">euphoria-wellness.com</span>
          <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
        </a>
      </div>

      <div className={`relative isolate overflow-hidden ${section === "contact" ? "bg-white" : "bg-[#201d1b]"}`}>
        {demoMounted && (
          <iframe
            ref={frame}
            id={frameId}
            src={frameSrc}
            title="Interactive Euphoria Wellness Studio demo"
            sandbox="allow-scripts allow-forms"
            className="absolute inset-0 size-full border-0 lg:[zoom:0.6]"
            inert={!ready}
          />
        )}
        <div
          aria-hidden={ready}
          className={`pointer-events-none motion-safe:transition-opacity motion-safe:duration-300 ${ready ? "opacity-0" : "opacity-100"}`}
        >
          <Image
            key={`${section}-${language}`}
            src={screenshots[section][language]}
            alt={imageAlt}
            sizes="(max-width: 1023px) 95vw, (max-width: 1350px) 65vw, 864px"
            className="h-auto max-h-[calc(100svh-8rem)] w-full object-contain motion-safe:animate-[euphoria-image-in_420ms_ease-out] lg:max-h-[min(70svh,44rem)]"
          />
        </div>
      </div>

      <div className="flex min-h-11 items-center justify-between gap-2 border-t border-white/15 px-4 py-1 text-xs">
        <span role="status">
          {loading
            ? "Loading interactive demo…"
            : ready
              ? "Demo mode · enquiries stay here"
              : state === "error"
                ? "The demo didn’t load. You can retry or visit the live site."
                : "Interactive preview"}
        </span>
        {ready && (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 font-medium text-[color:var(--text-heading)] hover:text-[color:var(--accent)]"
          >
            <X size={15} aria-hidden="true" /> Close demo
          </button>
        )}
      </div>
    </div>
  );
}
