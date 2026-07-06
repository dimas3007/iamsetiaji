"use client";

import { Music2, Pause } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface AmbientAudioBackgroundProps {
  controlVisible?: boolean;
  showDockControl?: boolean;
  src: string;
}

const FFT_SIZE = 1024;
const PARTICLE_COUNT = 96;
const DEFAULT_AMBIENT_VALUES = {
  "--ambient-bass-opacity": "0.22",
  "--ambient-band-offset": "0px",
  "--ambient-band-rotation": "-5deg",
  "--ambient-band-scale": "1",
  "--ambient-bass-soft-opacity": "0.16",
  "--ambient-mid-opacity": "0.2",
  "--ambient-mid-soft-opacity": "0.15",
  "--ambient-particle-opacity": "0.24",
  "--ambient-pattern-opacity": "0.18",
  "--ambient-pattern-shift": "0px",
  "--ambient-pattern-shift-inverse": "0px",
  "--ambient-pattern-shift-soft": "0px",
  "--ambient-secondary-offset": "0px",
  "--ambient-secondary-rotation": "4deg",
  "--ambient-secondary-scale": "1.04",
  "--ambient-treble-opacity": "0.2",
  "--ambient-treble-soft-opacity": "0.15",
  "--ambient-scale": "1",
};

interface AmbientParticle {
  band: 0 | 1;
  progress: number;
  vx: number;
  radius: number;
  phase: number;
  depth: number;
}

function getAverageFrequency(
  frequencyData: Uint8Array,
  audioContext: AudioContext,
  minFrequency: number,
  maxFrequency: number,
) {
  const binWidth = audioContext.sampleRate / FFT_SIZE;
  const startIndex = Math.max(0, Math.floor(minFrequency / binWidth));
  const endIndex = Math.min(frequencyData.length - 1, Math.ceil(maxFrequency / binWidth));
  let total = 0;
  let count = 0;

  for (let index = startIndex; index <= endIndex; index += 1) {
    total += frequencyData[index] ?? 0;
    count += 1;
  }

  return count ? total / count / 255 : 0;
}

export function AmbientAudioBackground({
  controlVisible = false,
  showDockControl = false,
  src,
}: AmbientAudioBackgroundProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const particlesRef = useRef<AmbientParticle[]>([]);
  const smoothedValuesRef = useRef({ bass: 0, mid: 0, treble: 0, energy: 0 });
  const [isMounted, setIsMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const mountFrame = window.requestAnimationFrame(() => setIsMounted(true));

    return () => window.cancelAnimationFrame(mountFrame);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const layer = layerRef.current;
    const canvas = canvasRef.current;

    if (!layer || !canvas) return;

    Object.entries(DEFAULT_AMBIENT_VALUES).forEach(([property, value]) => {
      layer.style.setProperty(property, value);
    });

    const layerElement = layer;
    const canvasElement = canvas;
    const context = canvasElement.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!context) return;

    const canvasContext = context;

    function createParticles() {
      particlesRef.current = Array.from({ length: PARTICLE_COUNT }, (_, index) => {
        return {
          band: index % 3 === 0 ? 1 : 0,
          progress: Math.random(),
          vx: 0.00005 + Math.random() * 0.00018,
          radius: 0.7 + Math.random() * 2.6,
          phase: Math.random() * Math.PI * 2,
          depth: 0.45 + Math.random() * 0.8,
        };
      });
    }

    function resizeCanvas() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvasElement.width = Math.floor(width * pixelRatio);
      canvasElement.height = Math.floor(height * pixelRatio);
      canvasElement.style.width = `${width}px`;
      canvasElement.style.height = `${height}px`;
      canvasContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      createParticles();
    }

    function renderFrame(time: number) {
      const audio = audioRef.current;
      const analyser = analyserRef.current;
      const audioContext = audioContextRef.current;
      const smoothed = smoothedValuesRef.current;
      const hasLiveAudio = Boolean(audio && analyser && audioContext && !audio.paused);

      if (hasLiveAudio && analyser && audioContext) {
        const frequencyData = new Uint8Array(analyser.frequencyBinCount);

        analyser.getByteFrequencyData(frequencyData);

        const nextBass = getAverageFrequency(frequencyData, audioContext, 24, 180);
        const nextMid = getAverageFrequency(frequencyData, audioContext, 360, 2200);
        const nextTreble = getAverageFrequency(frequencyData, audioContext, 3600, 10000);
        const nextEnergy = (nextBass + nextMid + nextTreble) / 3;

        smoothed.bass += (nextBass - smoothed.bass) * 0.16;
        smoothed.mid += (nextMid - smoothed.mid) * 0.12;
        smoothed.treble += (nextTreble - smoothed.treble) * 0.18;
        smoothed.energy += (nextEnergy - smoothed.energy) * 0.14;
      } else {
        smoothed.bass *= 0.94;
        smoothed.mid *= 0.94;
        smoothed.treble *= 0.94;
        smoothed.energy *= 0.94;
      }

      layerElement.style.setProperty("--ambient-bass-opacity", `${0.2 + smoothed.bass * 0.62}`);
      layerElement.style.setProperty("--ambient-bass-soft-opacity", `${0.15 + smoothed.bass * 0.42}`);
      layerElement.style.setProperty("--ambient-mid-opacity", `${0.18 + smoothed.mid * 0.54}`);
      layerElement.style.setProperty("--ambient-mid-soft-opacity", `${0.13 + smoothed.mid * 0.36}`);
      layerElement.style.setProperty("--ambient-treble-opacity", `${0.18 + smoothed.treble * 0.58}`);
      layerElement.style.setProperty("--ambient-treble-soft-opacity", `${0.12 + smoothed.treble * 0.42}`);
      layerElement.style.setProperty("--ambient-particle-opacity", `${0.2 + smoothed.energy * 0.56}`);
      layerElement.style.setProperty("--ambient-pattern-opacity", `${0.14 + smoothed.treble * 0.4}`);
      const patternShift = (time * 0.01 + smoothed.mid * 120) % 90;

      layerElement.style.setProperty("--ambient-pattern-shift", `${patternShift}px`);
      layerElement.style.setProperty("--ambient-pattern-shift-inverse", `${patternShift * -0.6}px`);
      layerElement.style.setProperty("--ambient-pattern-shift-soft", `${patternShift * 0.8}px`);
      layerElement.style.setProperty("--ambient-band-offset", `${(smoothed.mid - 0.2) * 64}px`);
      layerElement.style.setProperty("--ambient-band-rotation", `${-7 + smoothed.treble * 14}deg`);
      layerElement.style.setProperty("--ambient-band-scale", `${1 + smoothed.bass * 0.34}`);
      layerElement.style.setProperty("--ambient-secondary-offset", `${(0.2 - smoothed.mid) * 48}px`);
      layerElement.style.setProperty("--ambient-secondary-rotation", `${5 - smoothed.treble * 11}deg`);
      layerElement.style.setProperty("--ambient-secondary-scale", `${1.04 + smoothed.bass * 0.24}`);
      layerElement.style.setProperty("--ambient-scale", `${1 + smoothed.bass * 0.08}`);

      const width = window.innerWidth;
      const height = window.innerHeight;
      const particleAlpha = 0.12 + smoothed.energy * 0.48;
      const particleSpeed = reducedMotion.matches ? 0 : 0.8 + smoothed.bass * 6;
      const primaryAmplitude = 30 + smoothed.bass * 130;
      const secondaryAmplitude = 22 + smoothed.mid * 100;
      const treblePulse = 1 + smoothed.treble * 2.4;

      canvasContext.clearRect(0, 0, width, height);
      canvasContext.globalCompositeOperation = "multiply";

      particlesRef.current.forEach((particle) => {
        particle.progress = (particle.progress + particle.vx * particleSpeed) % 1;

        const x = particle.progress * (width + 180) - 90;
        const wave = Math.sin(particle.progress * Math.PI * 2.2 + time * 0.00055 + particle.phase);
        const smallWave = Math.cos(particle.progress * Math.PI * 5.4 + time * 0.0008 + particle.phase);
        const centerY =
          particle.band === 0
            ? height * 0.24 + wave * primaryAmplitude + smallWave * 18
            : height * 0.72 + wave * secondaryAmplitude - smallWave * 14;
        const y = centerY + Math.sin(time * 0.001 + particle.phase) * particle.depth * 18;
        const bandBias = particle.band === 0 ? 1 : 0.72;
        const pulse = (1 + Math.sin(time * 0.002 + particle.phase) * 0.22) * treblePulse;

        canvasContext.beginPath();
        canvasContext.fillStyle = `rgba(16, 16, 16, ${particleAlpha * bandBias})`;
        canvasContext.arc(x, y, particle.radius * pulse, 0, Math.PI * 2);
        canvasContext.fill();
      });

      animationFrameRef.current = requestAnimationFrame(renderFrame);
    }

    resizeCanvas();
    animationFrameRef.current = requestAnimationFrame(renderFrame);
    window.addEventListener("resize", resizeCanvas);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      window.removeEventListener("resize", resizeCanvas);
      void audioContextRef.current?.close();
    };
  }, [isMounted]);

  function prepareAudioGraph() {
    const audio = audioRef.current;

    if (!audio) return null;

    const AudioContextConstructor = window.AudioContext ?? window.webkitAudioContext;

    if (!AudioContextConstructor) return null;

    const audioContext = audioContextRef.current ?? new AudioContextConstructor();

    audioContextRef.current = audioContext;

    if (!sourceRef.current) {
      const source = audioContext.createMediaElementSource(audio);
      const analyser = audioContext.createAnalyser();
      const gain = audioContext.createGain();

      analyser.fftSize = FFT_SIZE;
      analyser.smoothingTimeConstant = 0.82;
      gain.gain.value = 0.82;

      source.connect(analyser);
      analyser.connect(gain);
      gain.connect(audioContext.destination);

      sourceRef.current = source;
      analyserRef.current = analyser;
    }

    return audioContext;
  }

  async function toggleAmbientAudio() {
    const audio = audioRef.current;
    const audioContext = prepareAudioGraph();

    if (!audio || !audioContext) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    if (audioContext.state === "suspended") await audioContext.resume();

    setIsPlaying(true);

    try {
      await audio.play();
    } catch {
      audio.pause();
      setIsPlaying(false);
    }
  }

  const ambientLayer = (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={
        isPlaying
          ? "ambient-audio-background ambient-audio-background-active"
          : "ambient-audio-background"
      }
    >
      <canvas ref={canvasRef} className="ambient-audio-particles" />
      <span className="ambient-audio-aurora ambient-audio-aurora-primary" />
      <span className="ambient-audio-aurora ambient-audio-aurora-secondary" />
      <span className="ambient-audio-pattern" />
      <span className="ambient-audio-grid" />
    </div>
  );

  const dockControl = (
    <button
      aria-label={isPlaying ? "Pause ambient music" : "Play ambient music"}
      className={
        showDockControl
          ? isPlaying
            ? "ambient-audio-dock-control ambient-audio-dock-control-visible ambient-audio-dock-control-playing"
            : "ambient-audio-dock-control ambient-audio-dock-control-visible"
          : "ambient-audio-dock-control"
      }
      type="button"
      onClick={toggleAmbientAudio}
    >
      <Music2 aria-hidden="true" size={15} />
    </button>
  );

  return (
    <>
      {isMounted ? createPortal(ambientLayer, document.body) : null}
      {isMounted && showDockControl ? createPortal(dockControl, document.body) : null}
      <div
        aria-hidden="true"
        className={isPlaying ? "ambient-audio-presence ambient-audio-presence-active" : "ambient-audio-presence"}
      />
      <button
        aria-pressed={isPlaying}
        className={
          controlVisible
            ? "ambient-audio-control ambient-audio-control-visible"
            : "ambient-audio-control"
        }
        type="button"
        onClick={toggleAmbientAudio}
      >
        {isPlaying ? <Pause aria-hidden="true" size={14} /> : <Music2 aria-hidden="true" size={14} />}
        <span>{isPlaying ? "Pause ambient" : "Play ambient"}</span>
      </button>
      <audio ref={audioRef} loop preload="metadata" src={src} />
    </>
  );
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}
