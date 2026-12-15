"use client";

import { useScroll, useSpring, useTransform } from "framer-motion";
import type { RefObject } from "react";

export function useRevealProgress(target: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 0.98", "start 0.54"],
  });

  return useSpring(scrollYProgress, { duration: 850, bounce: 0 });
}

export function useSideReveal(
  target: RefObject<HTMLElement | null>,
  distance: number,
  paused = false,
) {
  const easedProgress = useRevealProgress(target);
  const x = useTransform(easedProgress, [0, 1], [distance, 0]);
  const opacity = useTransform(easedProgress, [0, 1], [0.2, 1]);

  return paused ? undefined : { x, opacity };
}
