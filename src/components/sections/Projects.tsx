"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";

import Section from "@/components/layout/Section";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProjectCard from "@/components/sections/ProjectCard";
import { featuredProjects } from "@/data/projects";

const otherProjects = featuredProjects.filter((project) => project.id !== "euphoria-wellness");

const desktopMediaQuery = "(min-width: 768px)";

function subscribeToDesktopLayout(onChange: () => void) {
  const mediaQuery = window.matchMedia(desktopMediaQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function getDesktopLayoutSnapshot() {
  return window.matchMedia(desktopMediaQuery).matches;
}

function getServerLayoutSnapshot() {
  return false;
}

export default function Projects() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopLayout,
    getDesktopLayoutSnapshot,
    getServerLayoutSnapshot,
  );
  const visibleProjects = isDesktop ? 2 : 1;
  const lastIndex = Math.max(otherProjects.length - visibleProjects, 0);
  const currentIndex = Math.min(activeIndex, lastIndex);
  const atEnd = currentIndex === lastIndex;

  const scrollToProject = (index: number, instant = false) => {
    const carousel = carouselRef.current;
    const target = carousel?.children.item(index) as HTMLElement | null;
    const firstProject = carousel?.children.item(0) as HTMLElement | null;

    if (!carousel || !target || !firstProject) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    carousel.scrollTo({
      left: target.offsetLeft - firstProject.offsetLeft,
      behavior: instant || reducedMotion ? "instant" : "smooth",
    });
    setActiveIndex(index);
  };

  const syncActiveProject = () => {
    const carousel = carouselRef.current;
    const firstProject = carousel?.children.item(0) as HTMLElement | null;

    if (!carousel || !firstProject) return;

    const projectStep = firstProject.offsetWidth + 32;
    const nextIndex = Math.min(
      Math.max(Math.round(carousel.scrollLeft / projectStep), 0),
      lastIndex,
    );

    setActiveIndex(nextIndex);
  };

  return (
    <Section id="selected-work" className="overflow-x-clip py-24 md:py-32">
      <ScrollReveal effect="wipe">
        <h2 id="other-projects-heading" className="text-4xl md:text-5xl">
          More of my work
        </h2>
      </ScrollReveal>

      <ScrollReveal effect="lift" className="relative mt-12">
        <button
          type="button"
          aria-label="Show previous project"
          disabled={currentIndex === 0}
          onClick={() => scrollToProject(currentIndex - 1)}
          className="absolute top-1/2 left-0 z-10 flex size-11 -translate-x-1/3 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-heading)] shadow-[var(--shadow-card)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] disabled:cursor-not-allowed disabled:opacity-30 md:-translate-x-1/2 lg:-translate-x-[calc(100%+1rem)]"
        >
          <ChevronLeft aria-hidden="true" />
        </button>

        <div
          ref={carouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-labelledby="other-projects-heading"
          onScroll={syncActiveProject}
          className="flex snap-x snap-mandatory gap-8 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto"
        >
          {otherProjects.map((project, index) => (
            <div
              key={project.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${otherProjects.length}`}
              className="h-auto min-w-0 shrink-0 basis-full snap-start md:basis-[calc((100%-2rem)/2)]"
            >
              <ProjectCard {...project} priority={index < 2} />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label={atEnd && lastIndex > 0 ? "Show first project" : "Show next project"}
          disabled={lastIndex === 0}
          onClick={() => scrollToProject(atEnd ? 0 : currentIndex + 1, atEnd)}
          className="absolute top-1/2 right-0 z-10 flex size-11 translate-x-1/3 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text-heading)] shadow-[var(--shadow-card)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] disabled:cursor-not-allowed disabled:opacity-30 md:translate-x-1/2 lg:translate-x-[calc(100%+1rem)]"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </ScrollReveal>
    </Section>
  );
}
