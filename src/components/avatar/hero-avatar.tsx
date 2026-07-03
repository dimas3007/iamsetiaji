"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, type RefObject } from "react";

interface UseAvatarInteractionOptions {
  onAvatarClick?: () => void;
}

interface UseAvatarInteractionResult {
  avatarRef: RefObject<HTMLButtonElement | null>;
  motionRef: RefObject<HTMLSpanElement | null>;
  handleAvatarClick: () => void;
}

function getPrefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useAvatarInteraction({
  onAvatarClick,
}: UseAvatarInteractionOptions = {}): UseAvatarInteractionResult {
  const avatarRef = useRef<HTMLButtonElement>(null);
  const motionRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);
  const pointerFrameRef = useRef<number | null>(null);
  const latestPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (getPrefersReducedMotion()) return;

    if (!avatarRef.current) return;

    const avatarElement = avatarRef.current;

    const current = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const maxMove = 8;
    const interactionRadius = 320;

    function updateTarget() {
      const bounds = avatarElement.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const deltaX = latestPointerRef.current.x - centerX;
      const deltaY = latestPointerRef.current.y - centerY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance > interactionRadius) {
        target.x = 0;
        target.y = 0;
        return;
      }

      const strength = 1 - distance / interactionRadius;
      target.x = (deltaX / interactionRadius) * maxMove * strength;
      target.y = (deltaY / interactionRadius) * maxMove * strength;
    }

    function handlePointerMove(event: PointerEvent) {
      latestPointerRef.current = { x: event.clientX, y: event.clientY };

      if (pointerFrameRef.current) return;

      pointerFrameRef.current = window.requestAnimationFrame(() => {
        updateTarget();
        pointerFrameRef.current = null;
      });
    }

    function animateFollow() {
      current.x += (target.x - current.x) * 0.09;
      current.y += (target.y - current.y) * 0.09;

      avatarElement.style.setProperty("--avatar-x", `${current.x.toFixed(3)}px`);
      avatarElement.style.setProperty("--avatar-y", `${current.y.toFixed(3)}px`);

      frameRef.current = window.requestAnimationFrame(animateFollow);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    frameRef.current = window.requestAnimationFrame(animateFollow);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);

      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      if (pointerFrameRef.current) window.cancelAnimationFrame(pointerFrameRef.current);
    };
  }, []);

  const handleAvatarClick = useCallback(() => {
    onAvatarClick?.();

    if (getPrefersReducedMotion()) return;

    motionRef.current?.animate(
      [
        { transform: "scale(0.98) rotate(0deg)" },
        { transform: "scale(1.05) rotate(1.5deg)" },
        { transform: "scale(1) rotate(0deg)" },
      ],
      {
        duration: 420,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
    );
  }, [onAvatarClick]);

  return {
    avatarRef,
    handleAvatarClick,
    motionRef,
  };
}

interface HeroAvatarProps {
  onAvatarClick?: () => void;
}

export function HeroAvatar({ onAvatarClick }: HeroAvatarProps) {
  const { avatarRef, handleAvatarClick, motionRef } = useAvatarInteraction({
    onAvatarClick,
  });

  return (
    <button
      ref={avatarRef}
      aria-label="Dimas Setiaji mascot avatar"
      className="hero-avatar"
      onClick={handleAvatarClick}
      type="button"
    >
      <span ref={motionRef} className="hero-avatar-motion">
        <Image
          alt=""
          className="hero-avatar-image"
          draggable={false}
          height={1402}
          priority
          src="/avatar/mascot-transparent.svg"
          unoptimized
          width={1122}
        />
      </span>
    </button>
  );
}
