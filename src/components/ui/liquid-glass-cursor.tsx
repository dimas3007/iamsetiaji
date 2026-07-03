"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function LiquidGlassCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const label = labelRef.current;

    if (!cursor || !label) return;

    const cursorElement = cursor;
    const labelElement = label;

    const canUseCustomCursor = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    if (!canUseCustomCursor.matches) return;

    const cursorX = gsap.quickTo(cursorElement, "x", {
      duration: 0.18,
      ease: "power3.out",
    });
    const cursorY = gsap.quickTo(cursorElement, "y", {
      duration: 0.18,
      ease: "power3.out",
    });

    gsap.set(cursorElement, {
      autoAlpha: 0,
      xPercent: -50,
      yPercent: -50,
    });

    function moveCursor(event: PointerEvent) {
      cursorX(event.clientX);
      cursorY(event.clientY);
      gsap.to(cursorElement, {
        autoAlpha: 1,
        duration: 0.25,
        ease: "power2.out",
      });
    }

    function hideCursor() {
      gsap.to(cursorElement, {
        autoAlpha: 0,
        duration: 0.25,
        ease: "power2.out",
      });
    }

    function pressCursor() {
      document.documentElement.dataset.cursorPressed = "true";
    }

    function releaseCursor() {
      delete document.documentElement.dataset.cursorPressed;
    }

    function syncInteractiveState(event: PointerEvent) {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const isInteractive = Boolean(
        target.closest(
          "a, button, [role='button'], input, textarea, select, [data-cursor-label], [data-cursor]",
        ),
      );
      const labeledElement = target.closest<HTMLElement>("[data-cursor-label], [data-cursor]");
      const nextLabel = labeledElement?.dataset.cursorLabel ?? labeledElement?.dataset.cursor ?? "";

      document.documentElement.dataset.cursorInteractive = String(isInteractive);
      labelElement.textContent = nextLabel;
      document.documentElement.dataset.cursorLabel = nextLabel ? "true" : "false";
    }

    window.addEventListener("pointermove", moveCursor);
    window.addEventListener("pointermove", syncInteractiveState);
    window.addEventListener("pointerleave", hideCursor);
    window.addEventListener("pointerdown", pressCursor);
    window.addEventListener("pointerup", releaseCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("pointermove", syncInteractiveState);
      window.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("pointerdown", pressCursor);
      window.removeEventListener("pointerup", releaseCursor);
      delete document.documentElement.dataset.cursorInteractive;
      delete document.documentElement.dataset.cursorPressed;
      delete document.documentElement.dataset.cursorLabel;
    };
  }, []);

  return (
    <div aria-hidden="true" className="liquid-cursor-layer">
      <div ref={cursorRef} className="liquid-cursor-core">
        <span className="liquid-cursor-dot" />
        <span ref={labelRef} className="liquid-cursor-label" />
      </div>
    </div>
  );
}
