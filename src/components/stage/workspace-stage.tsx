"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bot,
  Braces,
  Code2,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Heart,
  Mail,
  PenTool,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { HeroAvatar } from "@/components/avatar/hero-avatar";
import { EditorialFocusText } from "@/components/editorial/editorial-statement";
import { VerticalNavbar } from "@/components/navigation/VerticalNavbar";
import { HighlightText } from "@/components/typography/HighlightText";
import { AmbientAudioBackground } from "@/components/ui/ambient-audio-background";
import { GlobalClickEffects } from "@/components/ui/global-click-effects";
import { contact } from "@/data/contact";

gsap.registerPlugin(ScrollTrigger);

const skillRows = [
  [
    { name: "JavaScript", category: "Language" },
    { name: "TypeScript", category: "Language" },
    { name: "Python", category: "Language" },
    { name: "PHP", category: "Language" },
    { name: "SQL", category: "Language" },
    { name: "HTML/CSS", category: "Language" },
    { name: "Java", category: "Language" },
    { name: "React.js", category: "Framework" },
    { name: "Next.js", category: "Framework" },
    { name: "Node.js", category: "Runtime" },
    { name: "Tailwind CSS", category: "Styling" },
  ],
  [
    { name: "Laravel", category: "Framework" },
    { name: "Spring Boot", category: "Framework" },
    { name: "FastAPI", category: "Framework" },
    { name: "MySQL", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "Supabase", category: "Database" },
    { name: "AWS", category: "Infra" },
    { name: "Vercel", category: "Infra" },
    { name: "GitHub Actions", category: "CI/CD" },
    { name: "Jenkins", category: "CI/CD" },
  ],
  [
    { name: "ComfyUI", category: "AI" },
    { name: "LangChain", category: "AI" },
    { name: "Gemini", category: "AI" },
    { name: "OpenRouter", category: "AI" },
    { name: "Claude", category: "AI" },
    { name: "Figma", category: "Design" },
    { name: "Adobe XD", category: "Design" },
    { name: "REST API", category: "Practice" },
    { name: "MVC", category: "Practice" },
    { name: "Architecture", category: "Practice" },
    { name: "Agile/Scrum", category: "Practice" },
  ],
];

const skillIconByCategory: Record<string, LucideIcon> = {
  AI: Bot,
  "CI/CD": Workflow,
  Database,
  Design: PenTool,
  Framework: Braces,
  Infra: Server,
  Language: Code2,
  Practice: Workflow,
  Runtime: Server,
  Styling: PenTool,
};

function SkillChip({ category, name }: { category: string; name: string }) {
  const Icon = skillIconByCategory[category] ?? Code2;

  return (
    <span className="skills-marquee-chip">
      <span className="skills-marquee-icon" aria-hidden="true">
        <Icon size={14} strokeWidth={2.2} />
      </span>
      <span className="skills-marquee-name">{name}</span>
    </span>
  );
}

const experienceRows = [
  {
    year: "2023 - Present",
    name: "Sport Travel Technologies Pte Ltd",
    role: "Software Engineer",
    logo: "/logo/experiences/golftraveler.png",
    detail: "Remote with a Singapore-based team, building and maintaining software for travel-related digital products.",
  },
  {
    year: "2023 - Present",
    name: "Coptera Career",
    role: "Co-Founder",
    logo: "/logo/products/coptera.png",
    detail: "AI-powered job platform with resume analysis, interview simulation, and job matching workflows.",
  },
  {
    year: "2019 - 2021",
    name: "PT. Loopeer Graha Utama",
    role: "Web Developer",
    logo: "/logo/experiences/loopeer.png",
    detail: "Built, maintained, and customized cooperative systems and company products based on client needs.",
  },
  {
    year: "2019",
    name: "PT. Arwana Sakti Mandiri",
    role: "Web Developer",
    logo: "/logo/experiences/arwanasaktimandiri.png",
    detail: "Worked on web development tasks for company systems and implementation needs.",
  },
  {
    year: "2018",
    name: "Institut Seni Budaya Indonesia Bandung",
    role: "Web Developer Intern",
    logo: "/logo/experiences/isbi.png",
    detail: "Internship focused on web development support and practical implementation work.",
  },
];

const productCards = [
  {
    name: "Coptera Career",
    description: "AI-powered job platform for resume analysis, interview simulation, and job matching.",
    focus: "Career product",
    highlights: ["Resume analysis", "Interview simulation", "Job matching"],
    href: "https://coptera.id",
    logo: "/logo/products/coptera.png",
    status: "Live / Co-Founded",
  },
  {
    name: "Orbit",
    description: "A personal productivity OS for habits, journaling, focus sessions, and calendar sync.",
    focus: "Personal OS",
    highlights: ["Daily planning", "Focus sessions", "Calendar recovery"],
    href: contact.githubHref,
    logo: "/logo/products/orbit.png",
    status: "In development",
  },
  {
    name: "Tinilink",
    description: "A scheduler for posting across every platform at once, so I stop doing it manually.",
    focus: "Content workflow",
    highlights: ["Multi-platform queue", "Post scheduling", "Content operations"],
    href: contact.githubHref,
    logo: "/logo/products/tinilink.png",
    status: "Active",
  },
  {
    name: "umotion",
    description: "Programmatic video generation, turning scripts and data into finished clips.",
    focus: "Video automation",
    highlights: ["Script to video", "Reusable templates", "Batch generation"],
    href: contact.githubHref,
    logo: "/logo/products/pixelcraft.png",
    status: "Experimental",
  },
  {
    name: "Roundtables",
    description: "A group chat where multiple AIs argue with each other so I do not have to pick just one opinion.",
    focus: "AI discussion",
    highlights: ["Multi-agent chat", "Opinion contrast", "Decision support"],
    href: contact.githubHref,
    logo: "/logo/products/kreavo.png",
    status: "Experimental",
  },
  {
    name: "Homeless Media",
    description: "A system that generates on-brand images automatically when design requests outpace design time.",
    focus: "Image system",
    highlights: ["Brand prompts", "Asset generation", "Creative ops"],
    href: contact.githubHref,
    logo: "/logo/products/uclube.png",
    status: "Prototype",
  },
  {
    name: "This site",
    description: "You are looking at it. It started messy and got better on the second pass.",
    focus: "Portfolio",
    highlights: ["Editorial motion", "Product narrative", "Personal system"],
    href: contact.githubHref,
    logo: "/logo/products/schedio.png",
    status: "Live",
  },
];

function GitHubActivityGrid() {
  return (
    <div className="github-activity-embed story-soft-reveal" aria-label="GitHub contribution activity">
      <img
        alt="GitHub contribution chart for dimas3007"
        className="github-contribution-image"
        loading="lazy"
        src="https://ghchart.rshah.org/161616/dimas3007"
      />
      <a
        aria-label="GitHub @dimas3007"
        className="hero-cta-button hero-cta-square github-activity-link"
        href={contact.githubHref}
        rel="noreferrer"
        target="_blank"
      >
        <svg aria-hidden="true" className="github-mark-icon" viewBox="0 0 24 24">
          <path
            d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.2-3.37-1.2-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.35 1.08 2.92.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 6c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}

function ProductRail() {
  return (
    <div className="product-scroll-window" aria-label="Product details">
      <div className="product-rail">
        <div className="product-rail-track">
          {productCards.map((product, index) => (
            <a
              aria-label={`Open ${product.name}`}
              className="product-rail-card"
              href={product.href}
              key={product.name}
              rel="noreferrer"
              target="_blank"
            >
              <div className="product-rail-preview">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className="product-card-visual" aria-hidden="true">
                  <Image alt="" className="product-rail-logo" height={168} src={product.logo} width={168} />
                </div>
              </div>
              <div className="product-rail-copy">
                <div className="product-rail-meta">
                  <span>{product.focus}</span>
                  <small>{product.status}</small>
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <ul>
                  {product.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <span className="product-link">
                  Open project <ExternalLink aria-hidden="true" size={14} strokeWidth={2.2} />
                </span>
              </div>
            </a>
          ))}
          <article className="product-rail-card product-rail-card-closing">
            <div className="product-rail-copy">
              <div className="product-rail-meta">
                <span>Next build</span>
                <small>Open ended</small>
              </div>
              <h3>More experiments are always moving.</h3>
              <p>
                The rail is intentionally scroll-driven, so each product can become a richer chapter with screenshots,
                metrics, and build notes later.
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

export function WorkspaceStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [emailState, setEmailState] = useState<"idle" | "copied">("idle");
  const [isHeroVisible, setIsHeroVisible] = useState(true);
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
      });
      return;
    }

    const context = gsap.context(() => {
      const sectionRevealDefaults = {
        ease: "power3.out",
        scrollTrigger: {
          start: "top 50%",
          toggleActions: "play none none reverse",
        },
      };

      gsap.fromTo(
        ".stage-enter",
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 1.15,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.2,
        },
      );

      gsap.fromTo(
        ".hero-avatar-cluster",
        { autoAlpha: 0, y: 28, scale: 0.92, filter: "blur(10px)" },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power3.out",
          delay: 0.14,
        },
      );

      gsap.fromTo(
        ".editorial-hero h1, .editorial-hero p, .hero-cta",
        { autoAlpha: 0, y: 22, filter: "blur(8px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.82,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.38,
        },
      );

      gsap.to(".hero-cover", {
        y: -42,
        autoAlpha: 0.28,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "48% top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.fromTo(
        "#story .story-title-line",
        { autoAlpha: 0, y: 72, filter: "blur(10px)", skewY: 2.5 },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          skewY: 0,
          duration: 1,
          stagger: 0.16,
          ...sectionRevealDefaults,
          scrollTrigger: {
            trigger: "#story",
            start: "top 54%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".story-line-stack > .editorial-focus-text").forEach((line, index) => {
        const section = line.closest("section");
        const direction = section?.id === "work" ? -26 : section?.id === "products" ? 26 : 0;
        const rotation = section?.id === "skills" ? -1.2 : section?.id === "contact" ? 1.1 : 0;

        gsap.fromTo(
          line,
          {
            autoAlpha: 0,
            x: direction,
            y: direction ? 18 : 32,
            rotate: rotation,
            filter: "blur(10px)",
          },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            rotate: 0,
            filter: "blur(0px)",
            duration: 0.86,
            delay: Math.min(index * 0.03, 0.12),
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 50%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      gsap.fromTo(
        ".experience-row",
        { autoAlpha: 0, x: -24 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".experience-table",
            start: "top 50%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        ".skills-marquee-chip",
        { autoAlpha: 0, y: 22, scale: 0.96 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.58,
          stagger: 0.018,
          ease: "back.out(1.35)",
          scrollTrigger: {
            trigger: "#skills",
            start: "top 50%",
            toggleActions: "play none none reverse",
          },
        },
      );

      const productWindow = root.querySelector<HTMLElement>(".product-scroll-window");
      const productRail = root.querySelector<HTMLElement>(".product-rail");
      const productTrack = root.querySelector<HTMLElement>(".product-rail-track");

      if (productWindow && productRail && productTrack) {
        const getProductScrollDistance = () => Math.max(1, productTrack.scrollWidth - productRail.clientWidth);
        const syncProductScrollSpace = () => {
          const scrollDistance = getProductScrollDistance();

          productWindow.style.setProperty("--product-scroll-distance", `${scrollDistance}px`);

          return scrollDistance;
        };

        ScrollTrigger.matchMedia({
          "(min-width: 900px)": () => {
            syncProductScrollSpace();

            const tween = gsap.to(productTrack, {
              x: () => -syncProductScrollSpace(),
              ease: "none",
              scrollTrigger: {
                trigger: productWindow,
                start: "top 58%",
                end: () => `+=${syncProductScrollSpace()}`,
                pin: productWindow,
                scrub: 0.8,
                anticipatePin: 1,
                pinSpacing: true,
                invalidateOnRefresh: true,
                onRefresh: syncProductScrollSpace,
              },
            });

            return () => tween.kill();
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".story-soft-reveal").forEach((item) => {
        gsap.fromTo(
          item,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 56%",
              end: "top 42%",
              scrub: 0.75,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".story-subtitle-line").forEach((line) => {
        const words = line.querySelectorAll(".subtitle-word");

        gsap.fromTo(
          words,
          { autoAlpha: 0.08 },
          {
            autoAlpha: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: line,
              start: "top 54%",
              end: "bottom 40%",
              scrub: 0.65,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".story-icon-word").forEach((word) => {
        ScrollTrigger.create({
          trigger: word,
          start: "top 58%",
          end: "bottom 38%",
          onEnter: () => word.classList.add("is-word-focused"),
          onEnterBack: () => word.classList.add("is-word-focused"),
        });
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

  useEffect(() => {
    function handleScroll() {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      if (maxScroll - window.scrollY < 4) {
        gsap.set("#contact .story-focus, #contact .story-soft-reveal", {
          autoAlpha: 1,
          color: "rgba(28, 25, 23, 1)",
        });
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const heroElement = hero;

    function updateHeroVisibility() {
      const bounds = heroElement.getBoundingClientRect();
      const isVisible = bounds.bottom > 80 && bounds.top < window.innerHeight - 80;

      setIsHeroVisible(isVisible);
    }

    const observer = new IntersectionObserver(updateHeroVisibility, {
      root: null,
      rootMargin: "-80px 0px -80px 0px",
      threshold: [0, 0.08, 0.2],
    });

    updateHeroVisibility();
    observer.observe(heroElement);
    window.addEventListener("scroll", updateHeroVisibility, { passive: true });
    window.addEventListener("resize", updateHeroVisibility);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateHeroVisibility);
      window.removeEventListener("resize", updateHeroVisibility);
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
                  showDockControl={!isHeroVisible}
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
              <span className="story-title-line">
                I build where ideas
              </span>
              <span className="story-title-line">
                start getting
              </span>
              <span className="story-title-line">
                <HighlightText type="italicShadow">real.</HighlightText>
              </span>
            </h2>

            <div className="story-line-stack mt-10 grid gap-7">
              <EditorialFocusText className="story-subtitle-line editorial-line max-w-4xl text-[clamp(2rem,4.8vw,5.4rem)] font-light leading-[1.02] tracking-tight text-stone-950/88">
                <span className="subtitle-word">Not</span>{" "}
                <span className="subtitle-word">just</span>{" "}
                <span className="subtitle-word">as</span>{" "}
                <span className="subtitle-word story-icon-word" data-icon="screen">
                  <span>screens</span>
                  <span className="story-word-icon" aria-hidden="true">
                    <Image alt="" height={48} src="/icon/screens.png" width={48} />
                  </span>
                </span>
                <span className="subtitle-word">,</span>{" "}
                <span className="subtitle-word">but</span>{" "}
                <span className="subtitle-word">as</span>{" "}
                <span className="subtitle-word story-icon-word" data-icon="flow">
                  <span>flows</span>
                  <span className="story-word-icon" aria-hidden="true">
                    <Image alt="" height={48} src="/icon/flows.png" width={48} />
                  </span>
                </span>
                <span className="subtitle-word">,</span>{" "}
                <span className="subtitle-word story-icon-word" data-icon="decision">
                  <span>decisions</span>
                  <span className="story-word-icon" aria-hidden="true">
                    <Image alt="" height={48} src="/icon/decisions.png" width={48} />
                  </span>
                </span>
                <span className="subtitle-word">,</span>{" "}
                <span className="subtitle-word">and</span>{" "}
                <span className="subtitle-word story-icon-word" data-icon="details">
                  <span>small details</span>
                  <span className="story-word-icon" aria-hidden="true">
                    <Image alt="" height={48} src="/icon/details.png" width={48} />
                  </span>
                </span>{" "}
                <span className="subtitle-word">that</span>{" "}
                <span className="subtitle-word">need</span>{" "}
                <span className="subtitle-word">to</span>{" "}
                <span className="subtitle-word">hold</span>{" "}
                <span className="subtitle-word story-icon-word" data-icon="together">
                  <span>together</span>
                  <span className="story-word-icon" aria-hidden="true">
                    <Image alt="" height={48} src="/icon/together.png" width={48} />
                  </span>
                </span>
                <span className="subtitle-word">.</span>
              </EditorialFocusText>
              <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(2rem,4.8vw,5.4rem)] font-light leading-[1.02] tracking-tight text-stone-950/88">
                I care about the part where a{" "}
                <span className="story-live-word story-live-word-rough">rough</span>{" "}
                idea becomes{" "}
                <span className="story-live-word story-live-word-clear">clear</span>{" "}
                enough to use.
              </EditorialFocusText>
              <EditorialFocusText className="editorial-line max-w-3xl text-[clamp(2rem,4.2vw,4.6rem)] font-medium leading-[1.04] tracking-tight text-stone-950">
                Where a feature stops being a{" "}
                <HighlightText
                  cursorLabel="NOTE"
                  note="The moment before software becomes real enough for people to react to it."
                  type="marker"
                >
                  note
                </HighlightText>
                , and starts becoming something people can{" "}
                <span className="story-action-word" data-action="click">
                  click
                </span>
                ,{" "}
                <span className="story-action-word" data-action="test">
                  test
                </span>
                ,{" "}
                <span className="story-action-word" data-action="improve">
                  improve
                </span>
                , and{" "}
                <span className="story-action-word" data-action="rely">
                  rely on
                </span>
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
          <div className="story-line-stack mt-5 grid gap-7">
            <EditorialFocusText className="story-focus max-w-4xl text-[clamp(2.3rem,5vw,5.8rem)] font-light leading-[1.02] tracking-tight text-stone-950">
              My work has moved through different{" "}
              <HighlightText type="italicShadow">environments</HighlightText>.
            </EditorialFocusText>
            <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(1.8rem,3.4vw,3.7rem)] font-light leading-[1.08] tracking-tight text-stone-950/88">
              Company systems. Client needs. Product ideas. Real workflows.
            </EditorialFocusText>
            <div className="experience-table story-soft-reveal" aria-label="Experience contexts">
              <div className="experience-table-header" aria-hidden="true">
                <span>Period</span>
                <span>Organization</span>
                <span>Role</span>
              </div>
              {experienceRows.map((item) => (
                <div className="experience-row" key={item.name}>
                  <span className="experience-year">{item.year}</span>
                  <span className="experience-name">{item.name}</span>
                  <span className="experience-role">{item.role}</span>
                  <span className="experience-hover-logo" aria-hidden="true">
                    <Image alt="" height={88} src={item.logo} width={88} />
                  </span>
                  <aside className="experience-detail-card">
                    <strong>{item.name}</strong>
                    <p>{item.detail}</p>
                  </aside>
                </div>
              ))}
            </div>
            <GitHubActivityGrid />
          </div>
        </section>

        <section
          id="products"
          className="product-scroll-section story-column mx-auto flex min-h-svh w-full scroll-mt-10 flex-col justify-center px-5 py-24 sm:px-8 lg:px-0"
        >
          <p className="story-soft-reveal text-xs font-bold uppercase tracking-[0.18em] text-stone-950/42">
            Products
          </p>
          <div className="story-line-stack mt-5 grid gap-7">
            <EditorialFocusText className="story-focus max-w-4xl text-[clamp(2.3rem,5vw,5.8rem)] font-light leading-[1.02] tracking-tight text-stone-950">
              Some ideas do not start as{" "}
              <HighlightText type="boxed">projects</HighlightText>.
            </EditorialFocusText>
            <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(1.8rem,3.4vw,3.7rem)] font-light leading-[1.08] tracking-tight text-stone-950/88">
              They start as <span className="story-action-word">small problems</span>,{" "}
              <span className="story-live-word story-live-word-rough">unfinished</span>{" "}
              thoughts, or things I wish existed.
            </EditorialFocusText>
            <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(1.6rem,3vw,3.2rem)] font-light leading-[1.12] tracking-tight text-stone-950">
              This is where I experiment with tools, workflows, and product ideas
              that might become something{" "}
              <span className="story-live-word story-live-word-clear">real</span>, or
              stay happily unfinished forever.
            </EditorialFocusText>
            <ProductRail />
          </div>
        </section>

        <section
          id="skills"
          className="story-column mx-auto flex min-h-svh w-full scroll-mt-10 flex-col justify-center px-5 py-24 sm:px-8 lg:px-0"
        >
          <p className="story-soft-reveal text-xs font-bold uppercase tracking-[0.18em] text-stone-950/42">
            Skills
          </p>
          <div className="story-line-stack mt-5 grid gap-7">
            <EditorialFocusText className="story-focus max-w-4xl text-[clamp(2.3rem,5vw,5.8rem)] font-light leading-[1.02] tracking-tight text-stone-950">
              The <span className="story-action-word">stack</span> grew. Not always on{" "}
              <HighlightText type="blurWord">purpose</HighlightText>.
            </EditorialFocusText>
            <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(1.8rem,3.4vw,3.7rem)] font-light leading-[1.08] tracking-tight text-stone-950/88">
              Interface, backend, database, deployment, product flow, and the glue between them.
            </EditorialFocusText>
            <EditorialFocusText className="editorial-line max-w-4xl text-[clamp(1.6rem,3vw,3.2rem)] font-light leading-[1.12] tracking-tight text-stone-950">
              But the goal stayed mostly the same: make the{" "}
              <span className="story-live-word story-live-word-clear">next step</span>{" "}
              easier for the person using it.
            </EditorialFocusText>
            <div className="skills-marquee story-soft-reveal" aria-label="Skills loop">
              {skillRows.map((row, rowIndex) => (
                <div
                  className="skills-marquee-row"
                  data-direction={rowIndex % 2 === 0 ? "left" : "right"}
                  key={row.map((skill) => skill.name).join("-")}
                >
                  {[...row, ...row].map((skill, skillIndex) => (
                    <SkillChip
                      category={skill.category}
                      key={`${skill.name}-${skillIndex}`}
                      name={skill.name}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="story-column mx-auto flex min-h-svh w-full scroll-mt-10 flex-col justify-center px-5 py-24 sm:px-8 lg:px-0"
        >
          <p className="story-soft-reveal text-xs font-bold uppercase tracking-[0.18em] text-stone-950/42">
            Contact
          </p>
          <div className="story-line-stack mt-5 grid gap-7">
            <EditorialFocusText className="story-focus max-w-4xl text-[clamp(2.3rem,5vw,5.8rem)] font-light leading-[1.02] tracking-tight text-stone-950">
              Ready for{" "}
              <HighlightText type="underline">collaboration</HighlightText>.
            </EditorialFocusText>
            <EditorialFocusText className="contact-copy editorial-line max-w-4xl text-[clamp(1.65rem,3vw,3.25rem)] font-light leading-[1.12] tracking-tight text-stone-950/88">
              Based in{" "}
              <span className="story-action-word">
                Indonesia <span className="indonesia-flag" aria-label="Indonesia flag" role="img" />
              </span>
              , open to working with people anywhere.
            </EditorialFocusText>
            <EditorialFocusText className="contact-copy editorial-line max-w-4xl text-[clamp(1.45rem,2.6vw,2.8rem)] font-light leading-[1.16] tracking-tight text-stone-950">
              Send the context, I&apos;ll help turn it into something usable.
            </EditorialFocusText>
          </div>
          <div className="contact-actions mt-8">
            <button className="hero-cta-button contact-cta-button" type="button" onClick={handleCopyEmail}>
              <span className="hero-cta-icon">
                <Mail aria-hidden="true" size={16} strokeWidth={2.4} />
              </span>
              {emailState === "copied" ? "Copied" : "Copy email"}
            </button>
            <a className="hero-cta-button contact-cta-button contact-cta-secondary" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer story-column mx-auto px-5 pb-10 pt-4 sm:px-8 lg:px-0">
        <p className="portfolio-footer-meta">
          (c) 2026 Dimas Setiaji. Made with <Heart aria-hidden="true" size={14} strokeWidth={2.2} /> love.
        </p>
      </footer>
    </div>
  );
}
