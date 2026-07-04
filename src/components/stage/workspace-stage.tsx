"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Download, GitBranch, Mail, MessageCircle } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { HeroAvatar } from "@/components/avatar/hero-avatar";
import { EditorialFocusText } from "@/components/editorial/editorial-statement";
import { VerticalNavbar } from "@/components/navigation/VerticalNavbar";
import { HighlightText } from "@/components/typography/HighlightText";
import { AmbientAudioBackground } from "@/components/ui/ambient-audio-background";
import { GlobalClickEffects } from "@/components/ui/global-click-effects";
import { contact } from "@/data/contact";

gsap.registerPlugin(ScrollTrigger);

export function WorkspaceStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [emailState, setEmailState] = useState<"idle" | "copied">("idle");
  const [isMusicControlVisible, setIsMusicControlVisible] = useState(false);

  const handleAvatarClick = useCallback(() => {
    setIsMusicControlVisible((current) => !current);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setEmailState("copied");
      window.setTimeout(() => setEmailState("idle"), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const rootElement = root;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      gsap.set(root.querySelectorAll(".stage-enter, .story-focus, .contact-closing-content"), {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
      });
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        ".stage-enter",
        { autoAlpha: 0, y: 24, filter: "blur(10px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.15,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.2,
        },
      );

      gsap.to(".hero-cover", {
        y: -42,
        autoAlpha: 0.28,
        filter: "blur(8px)",
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "48% top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.utils.toArray<HTMLElement>(".story-focus").forEach((item) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              end: "center 72%",
              scrub: true,
            },
          })
          .fromTo(
            item,
            {
              autoAlpha: 0.16,
              y: 30,
              filter: "blur(12px)",
              color: "rgba(28, 25, 23, 0.32)",
            },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              color: "rgba(28, 25, 23, 1)",
              ease: "none",
            },
          );
      });

      gsap.utils.toArray<HTMLElement>(".story-soft-reveal").forEach((item) => {
        gsap.fromTo(
          item,
          { autoAlpha: 0, y: 18, filter: "blur(10px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              end: "top 62%",
              scrub: 0.75,
            },
          },
        );
      });
    }, root);

    const setSceneX = gsap.quickTo(rootElement, "--scene-x", {
      duration: 0.9,
      ease: "power3.out",
    });
    const setSceneY = gsap.quickTo(rootElement, "--scene-y", {
      duration: 0.9,
      ease: "power3.out",
    });

    function handlePointerMove(event: PointerEvent) {
      const bounds = rootElement.getBoundingClientRect();
      const x = event.clientX / bounds.width - 0.5;
      const y = event.clientY / bounds.height - 0.5;

      setSceneX(x * 16);
      setSceneY(y * 12);
    }

    rootElement.addEventListener("pointermove", handlePointerMove);

    return () => {
      rootElement.removeEventListener("pointermove", handlePointerMove);
      context.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="portfolio-stage editorial-story has-ambient-background relative min-h-dvh overflow-x-hidden"
      style={
        {
          "--scene-x": 0,
          "--scene-y": 0,
        } as React.CSSProperties
      }
    >
      <GlobalClickEffects />
      <VerticalNavbar />

      <main>
        <section
          id="home"
          ref={heroRef}
          className="editorial-hero relative overflow-hidden px-5 py-28 text-stone-950 sm:px-8 lg:px-16"
        >
          <div className="hero-cover relative z-10 mx-auto flex min-h-[calc(100svh-14rem)] w-full max-w-7xl items-center justify-center">
            <div className="stage-enter hero-intro">
              <div className="hero-avatar-cluster">
                <span className="hero-avatar-hint" aria-hidden="true">
                  <span>click me</span>
                  <svg className="hero-avatar-hint-arrow" fill="none" viewBox="0 0 72 54">
                    <path
                      d="M6 10c20 0 34 8 43 25"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M44 35l10 5-1-11"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.6"
                    />
                  </svg>
                </span>
                <HeroAvatar onAvatarClick={handleAvatarClick} />
                <AmbientAudioBackground
                  controlVisible={isMusicControlVisible}
                  src="/music/ambient-lofi.wav"
                />
              </div>
              <h1 className="mt-7 max-w-lg text-center leading-[1.02] tracking-tight text-stone-950">
                <span className="block text-[clamp(1.9rem,4.5vw,3.9rem)] font-semibold">
                  Dimas Setiaji
                </span>
              </h1>
              <p className="mt-4 text-sm leading-6 text-stone-950/62">
                <HighlightText type="marker">Full-stack Engineer</HighlightText>
                <span className="mx-2 text-stone-950/34">/</span>
                <HighlightText type="boxed">Product Builder</HighlightText>
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-stone-950/54">
                Making ideas into{" "}
                <HighlightText cursorLabel="SYSTEMS" type="underline">
                  usable systems
                </HighlightText>
                .
                <br />
                No <HighlightText type="blurWord">noise</HighlightText>.{" "}
                <span className="text-stone-950/70">Just things that work.</span>
              </p>
              <div className="hero-cta mt-7">
                <a className="hero-cta-button" href={contact.twitterDmHref}>
                  <span className="hero-cta-icon">
                    <MessageCircle aria-hidden="true" size={14} strokeWidth={2.4} />
                  </span>
                  Twitter Dm
                </a>
                <span className="hero-cta-or">OR</span>
                <a className="hero-cta-button" href={`mailto:${contact.email}`}>
                  <span className="hero-cta-icon">
                    <Mail aria-hidden="true" size={14} strokeWidth={2.4} />
                  </span>
                  Email Me
                </a>
                <a
                  aria-label="GitHub"
                  className="hero-cta-button hero-cta-square"
                  href={contact.githubHref}
                >
                  <GitBranch aria-hidden="true" size={15} strokeWidth={2.4} />
                </a>
                <a
                  aria-label="Download resume"
                  className="hero-cta-button hero-cta-square"
                  href={contact.cvHref}
                >
                  <Download aria-hidden="true" size={15} strokeWidth={2.4} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="story"
          className="hero-story story-column mx-auto flex min-h-svh w-full scroll-mt-10 flex-col items-start px-5 pb-24 pt-32 sm:px-8 lg:px-0"
        >
          <div className="editorial-hero-copy w-full">
            <h2 className="editorial-hero-title story-focus font-serif text-[clamp(4rem,11vw,10.5rem)] leading-[0.82] tracking-tight">
              I build for the{" "}
              <HighlightText type="italicShadow">corners</HighlightText>.
            </h2>

            <div className="story-line-stack mt-10 grid gap-7">
              <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(2rem,4.8vw,5.4rem)] font-light leading-[1.02] tracking-tight text-stone-950/88">
                Of the internet that people actually open twice.
              </EditorialFocusText>
              <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(2rem,4.8vw,5.4rem)] font-light leading-[1.02] tracking-tight text-stone-950/88">
                The place where{" "}
                <span className="editorial-keyword">code</span>,{" "}
                <span className="editorial-keyword editorial-keyword-faded">design</span>,
                and <span className="editorial-keyword italic">deadlines</span>{" "}
                <HighlightText type="blurWord">blur</HighlightText> into something that ships anyway.
              </EditorialFocusText>
              <EditorialFocusText className="editorial-line max-w-3xl text-[clamp(2rem,4.2vw,4.6rem)] font-medium leading-[1.04] tracking-tight text-stone-950">
                I like systems with{" "}
                <HighlightText
                  cursorLabel="NOTE"
                  note="Where a bad deploy actually breaks something, so you learn to care before you ship."
                  type="marker"
                >
                  consequence.
                </HighlightText>
              </EditorialFocusText>
              <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(1.6rem,3.1vw,3.5rem)] font-light leading-[1.14] tracking-tight text-stone-950">
                My work is about making{" "}
                <HighlightText cursorLabel="UNTANGLE" type="doodle">
                  complexity
                </HighlightText>{" "}
                feel{" "}
                <HighlightText
                  cursorLabel="NOTE"
                  note="The parts users never see but always feel."
                  type="boxed"
                >
                  desirable
                </HighlightText>
                , without pretending it was ever simple.
              </EditorialFocusText>
              <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(1.6rem,3.1vw,3.5rem)] font-light leading-[1.14] tracking-tight text-stone-950">
                Usually for job seekers navigating a broken hiring process. Always for{" "}
                <HighlightText cursorLabel="EXPLORE" type="underline">
                  people
                </HighlightText>
                .
              </EditorialFocusText>
            </div>
          </div>
        </section>

        <section
          id="work"
          className="story-column mx-auto flex min-h-svh w-full scroll-mt-10 flex-col justify-center px-5 py-24 sm:px-8 lg:px-0"
        >
          <p className="story-soft-reveal text-xs font-bold uppercase tracking-[0.18em] text-stone-950/42">
            Work
          </p>
          <EditorialFocusText className="story-focus mt-5 max-w-4xl text-[clamp(2.3rem,5vw,5.8rem)] font-light leading-[1.02] tracking-tight text-stone-950">
            I have worked with teams across travel tech, internal tools,
            cooperative systems, and early-stage products.
          </EditorialFocusText>
        </section>

        <section
          id="products"
          className="story-column mx-auto flex min-h-svh w-full scroll-mt-10 flex-col justify-center px-5 py-24 sm:px-8 lg:px-0"
        >
          <p className="story-soft-reveal text-xs font-bold uppercase tracking-[0.18em] text-stone-950/42">
            Products
          </p>
          <EditorialFocusText className="story-focus mt-5 max-w-4xl text-[clamp(2.3rem,5vw,5.8rem)] font-light leading-[1.02] tracking-tight text-stone-950">
            Some things are client work. Some are products in progress. Some
            are experiments that got too interesting to ignore.
          </EditorialFocusText>
        </section>

        <section
          id="skills"
          className="story-column mx-auto flex min-h-svh w-full scroll-mt-10 flex-col justify-center px-5 py-24 sm:px-8 lg:px-0"
        >
          <p className="story-soft-reveal text-xs font-bold uppercase tracking-[0.18em] text-stone-950/42">
            Skills
          </p>
          <EditorialFocusText className="story-focus mt-5 max-w-4xl text-[clamp(2.3rem,5vw,5.8rem)] font-light leading-[1.02] tracking-tight text-stone-950">
            I work across the web stack: interface, backend, database,
            deployment, and product flow.
          </EditorialFocusText>
        </section>

        <section
          id="contact"
          className="story-column mx-auto flex min-h-svh w-full scroll-mt-10 flex-col justify-center px-5 py-24 sm:px-8 lg:px-0"
        >
          <p className="story-soft-reveal text-xs font-bold uppercase tracking-[0.18em] text-stone-950/42">
            Contact
          </p>
          <EditorialFocusText className="story-focus mt-5 max-w-4xl text-[clamp(2.3rem,5vw,5.8rem)] font-light leading-[1.02] tracking-tight text-stone-950">
            Get in touch for full-stack work, product ideas, useful tools, or
            thoughtful experiments.
          </EditorialFocusText>
          <div className="hero-actions story-soft-reveal mt-8 justify-start">
            <button type="button" onClick={handleCopyEmail}>
              {emailState === "copied" ? "Copied" : "Copy email"}
            </button>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </section>
      </main>
    </div>
  );
}
