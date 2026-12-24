import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  Palette,
  X,
} from "lucide-react";
import { profile } from "../data/portfolio";

const EASE = [0.22, 1, 0.36, 1];
// Gap between the rolled-up portrait and the code card below it.
const CARD_GAP = 10;
// Same motion for opening and closing.
const CARD_MOTION = { duration: 0.6, ease: EASE };

const headlineLine = {
  hidden: { y: "112%" },
  visible: { y: "0%", transition: { duration: 1, ease: EASE } },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

function CodeValue({ value }) {
  if (Array.isArray(value)) {
    return (
      <>
        {"["}
        {value.map((item, index) => (
          <span key={`${item}-${index}`}>
            {index > 0 ? ", " : ""}
            <span className="text-[#ffd98a]">"{item}"</span>
          </span>
        ))}
        {"]"}
      </>
    );
  }
  return <span className="text-[#ffd98a]">"{value}"</span>;
}

export default function Hero() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const codeCardRef = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const [stageHeight, setStageHeight] = useState(0);
  const [codeHeight, setCodeHeight] = useState(0);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches
  );
  const reduceMotion = useReducedMotion();

  // The code card and the ribbon only show on large screens.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Measure the stage and the code card, so the portrait stops exactly
  // where the code card begins.
  useEffect(() => {
    const stage = stageRef.current;
    const card = codeCardRef.current;
    if (!stage || !card) return undefined;
    const measure = () => {
      setStageHeight(stage.offsetHeight);
      setCodeHeight(card.offsetHeight);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(card);
    return () => observer.disconnect();
  }, [isDesktop]);

  const heroLabel = profile.heroHeadline.lines
    .flat()
    .map((part) => part.text)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  const hasPhoto = Boolean(profile.photo) && !imageFailed;
  const toggleCode = () => setCodeOpen((value) => !value);
  const codeLines = profile.codeCard.lines;
  const lineCount = codeLines.length + 3;
  const portraitHeight =
    stageHeight === 0
      ? "100%"
      : codeOpen
      ? Math.max(stageHeight - codeHeight - CARD_GAP, 0)
      : stageHeight;
  const cardTransition = reduceMotion ? { duration: 0.15 } : CARD_MOTION;
  const PortraitRoot = isDesktop ? motion.button : motion.div;
  const portraitProps = isDesktop
    ? {
        type: "button",
        onClick: toggleCode,
        "aria-expanded": codeOpen,
        "aria-controls": "hero-code",
        "aria-label": codeOpen ? "Hide code card" : "Show code card",
      }
    : {};

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;
    const element = heroRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100svh] flex-col overflow-hidden pb-6 pt-24 sm:pt-32 lg:pb-8 lg:pt-24"
    >
      {/* Backdrop: grid, soft cursor spotlight, and two blurred colour blooms. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_32%,black,transparent)]" />
        <div className="hero-glow absolute inset-0" />
        <div className="absolute -left-28 top-24 h-80 w-80 rounded-full bg-accent/25 blur-[110px]" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-accent-2/15 blur-[120px]" />
      </div>

      <div className="section-shell relative flex flex-1 flex-col">
        <motion.div
          className="flex shrink-0 flex-wrap items-center justify-between gap-3"
          {...fadeUp(0.05)}
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-muted backdrop-blur sm:text-[11px]">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent-2" />
            {profile.availability}
          </span>
        </motion.div>

        <div className="mt-7 flex flex-1 flex-col lg:mt-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Headline, intro, calls to action, and current course.
              Hidden on small screens so the portrait fits on the first screen. */}
          <motion.div className="hidden lg:col-span-7 lg:block" {...fadeUp(0.3)}>
            <h1
              aria-label={heroLabel}
              className="font-display text-[clamp(2.6rem,5.6vw,5.1rem)] leading-[0.9] tracking-[-0.03em]"
            >
              <span className="sr-only">{heroLabel}</span>
              {profile.heroHeadline.lines.map((line, lineIndex) => (
                <span
                  key={lineIndex}
                  aria-hidden="true"
                  className="block overflow-hidden pb-[0.1em]"
                >
                  <motion.span
                    variants={headlineLine}
                    initial="hidden"
                    animate="visible"
                    className="block"
                  >
                    {line.map((part, partIndex) => (
                      <span
                        key={partIndex}
                        className={`${part.italic ? "italic" : ""} ${
                          part.accent ? "text-accent-2" : ""
                        } ${part.underline ? "relative inline-block" : ""}`}
                      >
                        {part.text}
                        {part.underline ? (
                          <svg
                            viewBox="0 0 200 18"
                            preserveAspectRatio="none"
                            fill="none"
                            className="absolute -bottom-1 left-0 h-3 w-full text-accent-2 sm:-bottom-2 sm:h-4"
                          >
                            <path
                              d="M4 12C40 3 70 16 104 8s62-3 92 2"
                              stroke="currentColor"
                              strokeWidth="5"
                              strokeLinecap="round"
                            />
                          </svg>
                        ) : null}
                      </span>
                    ))}
                  </motion.span>
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-muted sm:text-[1.1rem]">
              {profile.heroIntro}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-primary">
                See my projects
                <ArrowUpRight size={17} strokeWidth={2.2} />
              </a>
              <a href="#contact" className="btn-outline">
                Get in touch
              </a>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-accent-ink">
                <GraduationCap size={17} strokeWidth={2} />
              </span>
              <p className="text-sm font-bold leading-snug text-ink">
                {profile.educationLine}
              </p>
            </div>
          </motion.div>

          {/* Portrait composition */}
          <motion.div
            className="relative mx-auto my-auto w-full max-w-[min(330px,max(160px,calc((100svh_-_290px)*0.8)))] sm:max-w-[min(360px,max(160px,calc((100svh_-_290px)*0.8)))] lg:col-span-5 lg:mx-0 lg:my-0 lg:max-w-[min(420px,max(220px,calc((100svh_-_290px)*0.8)))] lg:justify-self-end"
            {...fadeUp(0.5)}
          >
            {/* Stage keeps its size, so neither the page nor the text shifts */}
            <div ref={stageRef} className="relative aspect-[4/5]">
              {/* Lime card behind the photo. Holds the ribbon and frames the code card. */}
              <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-[40px] bg-accent">
                {/* Soft highlight and dot texture on the lime card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[40px] bg-[radial-gradient(130%_100%_at_12%_0%,rgba(255,255,255,0.42),transparent_55%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[40px] bg-[radial-gradient(rgba(19,26,5,0.2)_1px,transparent_1px)] opacity-35 [background-size:16px_16px]"
                />
              </div>

              {/* Photo card in front. Rolls up to make room for the code card. */}
              <PortraitRoot
                {...portraitProps}
                className="group absolute left-0 right-0 top-0 z-20 block w-full overflow-hidden rounded-[40px] border border-ink/10 bg-surface text-left shadow-[0_30px_60px_-28px_rgba(0,0,0,0.55)] will-change-[height] lg:cursor-pointer"
                initial={false}
                animate={{ height: portraitHeight }}
                transition={cardTransition}
              >
                <motion.span
                  className="block h-full w-full will-change-transform"
                  animate={{ scale: 1 }}
                  whileHover={{ scale: codeOpen ? 1 : 1.03 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  {hasPhoto ? (
                    <img
                      src={profile.photo}
                      alt={profile.photoAlt || `Portrait of ${profile.name}`}
                      className="h-full w-full scale-[1.02] object-cover object-[50%_28%] saturate-[1.04] contrast-[1.02]"
                      loading="eager"
                      decoding="async"
                      onError={() => setImageFailed(true)}
                    />
                  ) : (
                    <span className="relative flex h-full w-full flex-col items-center justify-center gap-5 overflow-hidden bg-surface px-4 text-center">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_18%,rgba(201,246,90,0.22),transparent_60%)]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(140,150,130,0.16)_1px,transparent_1px)] opacity-60 [background-size:18px_18px]"
                      />
                      <span className="relative grid h-32 w-32 place-items-center rounded-full border border-accent/60 bg-accent/10 p-2 sm:h-36 sm:w-36">
                        <span className="grid h-full w-full place-items-center rounded-full bg-accent font-display text-[3.4rem] leading-none tracking-[-0.02em] text-accent-ink sm:text-[4rem]">
                          {profile.initials}
                        </span>
                      </span>
                      <span className="relative">
                        <span className="block font-display text-[1.7rem] italic leading-none text-ink">
                          {profile.name}
                        </span>
                        <span className="mt-2 block font-mono text-[8px] uppercase leading-relaxed tracking-[0.11em] text-muted sm:text-[9px]">
                          {profile.educationLine}
                        </span>
                      </span>
                    </span>
                  )}
                </motion.span>

                {hasPhoto ? (
                  <span className="pointer-events-none absolute bottom-4 left-4 z-10 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-xs font-bold text-[#f5f4ec] backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span className="truncate">{profile.name}</span>
                  </span>
                ) : null}

                {/* Soft shade that deepens while the code card is pulled down */}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#0b0e0c]"
                  initial={false}
                  animate={{ opacity: codeOpen ? 0.4 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </PortraitRoot>

              {/* Clip layer for the code card, aligned with the lime card */}
              {isDesktop ? (
              <div className="pointer-events-none absolute inset-0 z-30 translate-x-2 translate-y-2 overflow-hidden rounded-[40px]">
                <motion.div
                  ref={codeCardRef}
                  id="hero-code"
                  aria-hidden={!codeOpen}
                  inert={!codeOpen}
                  initial={false}
                  animate={{
                    y: reduceMotion ? "0%" : codeOpen ? "0%" : "105%",
                    opacity: codeOpen ? 1 : 0,
                  }}
                  transition={cardTransition}
                  className={`absolute inset-x-2 bottom-2 overflow-hidden rounded-[22px] border border-white/10 bg-[#0f130d] shadow-[0_26px_60px_-22px_rgba(0,0,0,0.72)] ${
                    codeOpen ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#c9f65a]/80 to-transparent"
                  />

                  <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-3.5 py-2.5">
                    <span
                      aria-hidden="true"
                      className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#c9f65a] font-mono text-[8px] font-extrabold tracking-tight text-[#131a05]"
                    >
                      TS
                    </span>
                    <span className="truncate font-mono text-[10px] font-medium tracking-wide text-[#d7dbd2]">
                      {profile.codeCard.name}.config.ts
                    </span>
                    <button
                      type="button"
                      onClick={toggleCode}
                      aria-label="Close code card"
                      className="ml-auto grid h-6 w-6 cursor-pointer place-items-center rounded-full text-[#9aa397] transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <X size={13} strokeWidth={2.4} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex">
                    <div
                      aria-hidden="true"
                      className="select-none border-r border-white/[0.06] bg-white/[0.02] py-3 pl-2 pr-1.5 text-right font-mono text-[10px] leading-[1.8] text-[#55604f] sm:pl-2.5 sm:pr-2 sm:text-[11px]"
                    >
                      {Array.from({ length: lineCount }, (_, index) => (
                        <div key={index}>{index + 1}</div>
                      ))}
                    </div>

                    <pre className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-pre py-3 pl-2 pr-2 font-mono text-[10px] leading-[1.8] text-[#e9e8df] sm:pl-3 sm:pr-2.5 sm:text-[11px]">
                      <code>
                        <span className="text-[#7f8a78]">
                          {profile.codeCard.comment}
                        </span>
                        {"\n"}
                        <span className="text-[#ff9278]">const</span>{" "}
                        <span className="text-[#c9f65a]">
                          {profile.codeCard.name}
                        </span>{" "}
                        <span className="text-[#6f7a69]">=</span> {"{\n"}
                        {codeLines.map((line) => (
                          <span key={line.key}>
                            {"  "}
                            <span className="text-[#a9b3a2]">{line.key}</span>
                            <span className="text-[#6f7a69]">:</span>{" "}
                            <CodeValue value={line.value} />
                            <span className="text-[#6f7a69]">,</span>
                            {"\n"}
                          </span>
                        ))}
                        <span className="text-[#6f7a69]">{"};"}</span>
                        <span className="animate-blink ml-1 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-[#c9f65a]" />
                      </code>
                    </pre>
                  </div>
                </motion.div>
              </div>
              ) : null}

              {/* Hanging ribbon attached to the lime card. Toggles the code card. */}
              {isDesktop ? (
              <motion.button
                type="button"
                onClick={toggleCode}
                aria-expanded={codeOpen}
                aria-controls="hero-code"
                aria-label={codeOpen ? "Hide code card" : "Show code card"}
                animate={{ y: codeOpen ? 5 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 13 }}
                className="ribbon-trigger absolute right-[18px] top-full z-40 h-[104px] w-[42px] cursor-pointer translate-x-2 translate-y-2 drop-shadow-[0_14px_16px_rgba(0,0,0,0.22)] sm:right-[26px] sm:h-[112px] sm:w-[46px]"
              >
                <span
                  aria-hidden="true"
                  className="ribbon-wave ribbon-tail flex h-full w-full items-start justify-center bg-accent pt-2.5 text-accent-ink"
                >
                  <span className="whitespace-nowrap font-mono text-[9px] font-bold uppercase leading-none tracking-[0.12em] [writing-mode:vertical-rl]">
                    CLICK HERE
                  </span>
                </span>
                <ChevronDown
                  size={13}
                  strokeWidth={3}
                  aria-hidden="true"
                  className={`absolute bottom-2 left-1/2 z-10 -translate-x-1/2 transition-transform duration-300 ${
                    codeOpen ? "rotate-180" : ""
                  }`}
                />
              </motion.button>
              ) : null}

              {/* Rotating "open to internships" seal */}
              <div className="absolute -left-4 -top-6 z-40 grid h-[76px] w-[76px] place-items-center rounded-full border border-line bg-surface shadow-soft sm:-left-6 sm:-top-7 sm:h-[104px] sm:w-[104px]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="animate-spin-slow absolute inset-0 h-full w-full"
                >
                  <defs>
                    <path
                      id="hero-seal-path"
                      d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-ink font-mono text-[8px] font-semibold uppercase">
                    <textPath
                      href="#hero-seal-path"
                      startOffset="0"
                      letterSpacing="1.35"
                    >
                      Open to internships • Say hello •
                    </textPath>
                  </text>
                </svg>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-ink sm:h-9 sm:w-9">
                  <ArrowUpRight size={17} strokeWidth={2.2} />
                </span>
              </div>

              {/* Floating label, top right */}
              <div className="animate-float absolute -top-5 right-0 z-40 hidden items-center gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-soft backdrop-blur sm:-right-4 sm:flex">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-ink">
                  <Palette size={18} strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-sm font-extrabold leading-tight">
                    Learn × Build
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    One step at a time
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-auto flex shrink-0 justify-center pt-10 lg:pt-6"
          {...fadeUp(0.95)}
        >
          <a
            href="#work"
            className="group inline-flex flex-col items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
          >
            Scroll to explore
            <span className="block h-8 w-px overflow-hidden bg-line">
              <motion.span
                className="block h-4 w-px bg-ink"
                animate={{ y: ["-110%", "220%"] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
