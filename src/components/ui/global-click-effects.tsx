"use client";

import { useEffect, useRef } from "react";

const MAX_SPARKS = 8;
const EFFECT_DURATION_MS = 720;

function getAudioContext() {
  const AudioContextConstructor = window.AudioContext ?? window.webkitAudioContext;

  return AudioContextConstructor ? new AudioContextConstructor() : null;
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

export function GlobalClickEffects() {
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function playClickSound() {
      const audioContext = audioContextRef.current ?? getAudioContext();

      if (!audioContext) return;

      audioContextRef.current = audioContext;

      if (audioContext.state === "suspended") {
        void audioContext.resume();
      }

      const startTime = audioContext.currentTime;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(720, startTime);
      oscillator.frequency.exponentialRampToValueAtTime(340, startTime + 0.08);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.035, startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.11);

      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.12);
    }

    function createClickEffect(event: PointerEvent) {
      playClickSound();

      if (prefersReducedMotion.matches || event.pointerType === "touch") return;

      const effect = document.createElement("span");
      effect.className = "global-click-effect";
      effect.style.left = `${event.clientX}px`;
      effect.style.top = `${event.clientY}px`;

      for (let index = 0; index < MAX_SPARKS; index += 1) {
        const spark = document.createElement("span");
        const angle = (index / MAX_SPARKS) * Math.PI * 2;
        const distance = 14 + (index % 3) * 5;

        spark.className = "global-click-spark";
        spark.style.setProperty("--spark-x", `${Math.cos(angle) * distance}px`);
        spark.style.setProperty("--spark-y", `${Math.sin(angle) * distance}px`);
        spark.style.setProperty("--spark-delay", `${index * 12}ms`);
        effect.appendChild(spark);
      }

      document.body.appendChild(effect);
      window.setTimeout(() => effect.remove(), EFFECT_DURATION_MS);
    }

    window.addEventListener("pointerdown", createClickEffect, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", createClickEffect);
      void audioContextRef.current?.close();
      audioContextRef.current = null;
    };
  }, []);

  return null;
}
