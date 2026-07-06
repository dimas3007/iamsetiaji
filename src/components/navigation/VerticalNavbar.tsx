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

    let animationFrameId = 0;

    function updateActiveSection() {
      const activationPoint = window.innerHeight * 0.44;
      const activeSection =
        sections.find((section) => {
          const bounds = section.getBoundingClientRect();

          return bounds.top <= activationPoint && bounds.bottom > activationPoint;
        }) ??
        sections.reduce((closestSection, section) => {
          const closestDistance = Math.abs(closestSection.getBoundingClientRect().top - activationPoint);
          const sectionDistance = Math.abs(section.getBoundingClientRect().top - activationPoint);

          return sectionDistance < closestDistance ? section : closestSection;
        });

      setActiveSectionId(activeSection.id);
    }

    function requestActiveSectionUpdate() {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = window.requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();
    window.addEventListener("scroll", requestActiveSectionUpdate, { passive: true });
    window.addEventListener("resize", requestActiveSectionUpdate);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", requestActiveSectionUpdate);
      window.removeEventListener("resize", requestActiveSectionUpdate);
    };
  }, [sectionIds]);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      const targetSection = document.getElementById(sectionId);

      if (!targetSection) return;

      playNavigationClickSound();
      setActiveSectionId(sectionId);
      targetSection.scrollIntoView({ block: "start" });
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
