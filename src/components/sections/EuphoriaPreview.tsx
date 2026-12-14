import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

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
type PreviewProps = {
  id: string;
  language: DemoLanguage;
  section: DemoSection;
};

export default function EuphoriaPreview({ id, language, section }: PreviewProps) {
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
        <Image
          src={screenshots[section][language]}
          alt={imageAlt}
          sizes="(max-width: 1023px) 95vw, (max-width: 1350px) 65vw, 864px"
          className="h-auto max-h-[calc(100svh-8rem)] w-full object-contain lg:max-h-[min(70svh,44rem)]"
        />
      </div>
    </div>
  );
}
