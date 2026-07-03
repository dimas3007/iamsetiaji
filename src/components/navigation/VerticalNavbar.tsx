"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

interface NavigationItem {
  id: string;
  label: string;
}

const navigationItems: NavigationItem[] = [
  { id: "home", label: "Home" },
  { id: "story", label: "Story" },
  { id: "work", label: "Work" },
  { id: "products", label: "Products" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function VerticalNavbar() {
  const [activeSectionId, setActiveSectionId] = useState(navigationItems[0].id);
  const sectionIds = useMemo(() => navigationItems.map((item) => item.id), []);

  const playNavigationClickSound = useCallback(() => {
    // Reserved for a future consent-aware sound effect.
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((sectionId) => document.getElementById(sectionId))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((entryA, entryB) => entryB.intersectionRatio - entryA.intersectionRatio);

        const mostVisibleSectionId = visibleEntries[0]?.target.id;

        if (mostVisibleSectionId) {
          setActiveSectionId(mostVisibleSectionId);
        }
      },
      {
        root: null,
        rootMargin: "-32% 0px -52% 0px",
        threshold: [0.12, 0.24, 0.42, 0.64],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const targetSection = document.getElementById(sectionId);

      if (!targetSection) return;

      playNavigationClickSound();
      setActiveSectionId(sectionId);
      targetSection.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    },
    [playNavigationClickSound],
  );

  return (
    <nav
      aria-label="Primary sections"
      className="fixed left-5 top-5 z-50 sm:left-10 sm:top-10"
    >
      <ul className="flex flex-col gap-1.5">
        {navigationItems.map((item) => {
          const isActive = activeSectionId === item.id;

          return (
            <li key={item.id}>
              <button
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex h-6 items-center pl-3 pr-1 text-left text-[0.82rem] tracking-normal text-stone-950 transition-[font-weight,opacity,transform] duration-300 ease-out",
                  "hover:translate-x-1 hover:opacity-85 focus-visible:translate-x-1 focus-visible:opacity-100 focus-visible:outline-none",
                  isActive ? "font-bold opacity-100" : "font-semibold opacity-45",
                )}
                onClick={() => handleNavigate(item.id)}
                type="button"
              >
                <span
                  className={cn(
                    "vertical-nav-label",
                    isActive && "highlight-text vertical-nav-label-active",
                  )}
                  data-highlight-type={isActive ? "italicShadow" : undefined}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
