"use client";

import { motion, useTransform } from "framer-motion";
import { useCallback, useRef, type ReactNode } from "react";

import { useRevealProgress } from "@/lib/useSideReveal";

type Effect = {
  transform?: [string, string];
  clipPath?: [string, string];
};

const effects = {
  fade: {},
  wipe: {
    clipPath: ["inset(-6px 100% -6px -6px)", "inset(-6px -6px -6px -6px)"],
  },
  lift: {
    transform: ["translateY(64px) scale(0.92)", "translateY(0px) scale(1)"],
  },
  aperture: {
    clipPath: ["circle(8% at 50% 50%)", "circle(74% at 50% 50%)"],
    transform: ["scale(0.86)", "scale(1)"],
  },
  tilt: {
    transform: [
      "perspective(900px) rotateX(35deg) translateY(40px)",
      "perspective(900px) rotateX(0deg) translateY(0px)",
    ],
  },
  slide: {
    transform: ["translateX(116px)", "translateX(0px)"],
  },
} satisfies Record<string, Effect>;

type ScrollRevealProps = {
  children: ReactNode;
  effect: keyof typeof effects;
  className?: string;
  as?: "div" | "article";
};

export default function ScrollReveal({
  children,
  effect,
  className,
  as = "div",
}: ScrollRevealProps) {
  const target = useRef<HTMLElement>(null);
  const setTarget = useCallback((element: HTMLElement | null) => {
    target.current = element;
  }, []);
  const progress = useRevealProgress(target);
  const { transform: transforms, clipPath: clips }: Effect = effects[effect];
  const transform = useTransform(progress, [0, 1], transforms ?? ["none", "none"]);
  const clipPath = useTransform(progress, [0, 1], clips ?? ["none", "none"]);
  const opacity = useTransform(progress, [0, 1], [0.2, 1]);
  const Element = as === "article" ? motion.article : motion.div;

  return (
    <Element
      ref={setTarget}
      data-scroll-reveal
      data-scroll-effect={effect}
      className={className}
      style={{ transform, clipPath, opacity }}
    >
      {children}
    </Element>
  );
}
