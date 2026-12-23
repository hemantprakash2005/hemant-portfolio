import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, GraduationCap, Palette } from 'lucide-react';
import { profile } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

const headlineLine = {
  hidden: { y: '112%' },
  visible: { y: '0%', transition: { duration: 1, ease: EASE } },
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
        {'['}
        {value.map((item, index) => (
          <span key={`${item}-${index}`}>
            {index > 0 ? ', ' : ''}
            <span className="text-[#ffd98a]">"{item}"</span>
          </span>
        ))}
        {']'}
      </>
    );
  }
  return <span className="text-[#ffd98a]">"{value}"</span>;
}

export default function Hero() {
  const heroRef = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);

  const heroLabel = profile.heroHeadline.lines
    .flat()
    .map((part) => part.text)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
  const hasPhoto = Boolean(profile.photo) && !imageFailed;
  const toggleCode = () => setCodeOpen((value) => !value);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const element = heroRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    element.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-24"
    >
      {/* Backdrop: grid, soft cursor spotlight, and two blurred colour blooms. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_32%,black,transparent)]" />
        <div className="hero-glow absolute inset-0" />
        <div className="absolute -left-28 top-24 h-80 w-80 rounded-full bg-accent/25 blur-[110px]" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-accent-2/15 blur-[120px]" />
      </div>

      <div className="section-shell relative">
        <motion.div
          className="flex flex-wrap items-center justify-between gap-3"
          {...fadeUp(0.05)}
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-muted backdrop-blur sm:text-[11px]">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent-2" />
            {profile.availability}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block sm:text-[11px]">
            Student Portfolio — 2026
          </span>
        </motion.div>

        <div className="mt-7 grid gap-14 lg:mt-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Headline, intro, calls to action, and current course */}
          <motion.div className="lg:col-span-7" {...fadeUp(0.3)}>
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
                        className={`${part.italic ? 'italic' : ''} ${
                          part.accent ? 'text-accent-2' : ''
                        } ${part.underline ? 'relative inline-block' : ''}`}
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
            className="relative mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:col-span-5 lg:mx-0 lg:max-w-[420px] lg:justify-self-end"
            {...fadeUp(0.5)}
          >
            <div className="relative">
              {/* Offset lime backdrop */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-3 h-[92%] w-[92%] rounded-[40px] bg-accent sm:-bottom-5 sm:-right-4"
              />

              {/* Rotating "open to internships" seal */}
              <div className="absolute -left-4 -top-7 z-20 grid h-[88px] w-[88px] place-items-center rounded-full border border-line bg-surface shadow-soft sm:-left-6 sm:h-[104px] sm:w-[104px]">
                <svg aria-hidden="true" viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full">
                  <defs>
                    <path
                      id="hero-seal-path"
                      d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-ink font-mono text-[8px] font-semibold uppercase">
                    <textPath href="#hero-seal-path" startOffset="0" letterSpacing="1.35">
                      Open to internships • Say hello •
                    </textPath>
                  </text>
                </svg>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-ink">
                  <ArrowUpRight size={17} strokeWidth={2.2} />
                </span>
              </div>

              {/* Portrait frame: click or tap the photo to toggle the code card */}
              <button
                type="button"
                onClick={toggleCode}
                aria-expanded={codeOpen}
                aria-controls="hero-code"
                aria-label={codeOpen ? 'Hide code card' : 'Show code card'}
                className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[40px] border border-line bg-surface text-left shadow-soft"
              >
                <motion.span
                  className="block h-full w-full will-change-transform"
                  animate={{ scale: codeOpen ? 1.05 : 1 }}
                  whileHover={{ scale: codeOpen ? 1.05 : 1.03 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  {hasPhoto ? (
                    <img
                      src={profile.photo}
                      alt={profile.photoAlt || `Portrait of ${profile.name}`}
                      className="h-full w-full object-cover object-top"
                      loading="eager"
                      decoding="async"
                      onError={() => setImageFailed(true)}
                    />
                  ) : (
                    <span className="flex h-full w-full flex-col items-center justify-center gap-4 bg-surface px-6 text-center">
                      <span className="grid h-28 w-28 place-items-center rounded-full bg-accent font-display text-[3.2rem] leading-none text-accent-ink sm:h-32 sm:w-32">
                        {profile.initials}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        {profile.name}
                      </span>
                    </span>
                  )}
                </motion.span>

                {/* Soft shade that deepens when the code card is open */}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#0b0e0c]"
                  initial={false}
                  animate={{ opacity: codeOpen ? 0.4 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </button>

              {/* Code card: overlays the portrait, so the page never scrolls or shifts */}
              <AnimatePresence>
                {codeOpen && (
                  <motion.div
                    key="hero-code"
                    id="hero-code"
                    initial={{ opacity: 0, y: -48, scale: 0.93, rotate: -1.2 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      rotate: 0,
                      transition: { type: 'spring', stiffness: 300, damping: 24, mass: 0.85 },
                    }}
                    exit={{
                      opacity: 0,
                      y: -18,
                      scale: 0.97,
                      transition: { duration: 0.2, ease: 'easeIn' },
                    }}
                    className="absolute inset-x-2 bottom-2 z-40 rounded-[24px] border border-line bg-surface p-2 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.55)] sm:inset-x-3 sm:bottom-3"
                  >
                    <div className="flex items-center gap-2 px-2.5 py-1.5">
                      <span className="flex gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-accent-2/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-accent/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-muted/40" />
                      </span>
                      <span className="ml-2 truncate font-mono text-[10px] tracking-wide text-muted">
                        {profile.codeCard.name}.config.ts
                      </span>
                      <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:block">
                        main
                      </span>
                    </div>

                    <pre className="no-scrollbar overflow-x-auto rounded-[16px] bg-[#11150f] p-3 font-mono text-[10px] leading-[1.7] text-[#e9e8df] sm:p-3.5 sm:text-[11.5px]">
                      <code>
                        <span className="text-[#8d968a]">{profile.codeCard.comment}</span>
                        {'\n'}
                        <span className="text-[#ff9278]">const</span>{' '}
                        <span className="text-[#c9f65a]">{profile.codeCard.name}</span>
                        {' = {\n'}
                        {profile.codeCard.lines.map((line) => (
                          <span key={line.key}>
                            {'  '}
                            {line.key}: <CodeValue value={line.value} />,{'\n'}
                          </span>
                        ))}
                        {'};'}
                        <span className="animate-blink ml-1 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-[#c9f65a]" />
                      </code>
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Hanging ribbon with a cut tail. Also toggles the code card. */}
              <button
                type="button"
                onClick={toggleCode}
                aria-expanded={codeOpen}
                aria-controls="hero-code"
                aria-label={codeOpen ? 'Hide code card' : 'Show code card'}
                className="ribbon-trigger absolute right-7 top-full z-30 -mt-px h-[104px] w-[42px] cursor-pointer drop-shadow-[0_14px_16px_rgba(0,0,0,0.22)] sm:right-9 sm:h-[112px] sm:w-[46px]"
              >
                <span
                  aria-hidden="true"
                  className="ribbon-wave ribbon-tail flex h-full w-full items-start justify-center bg-accent pt-2.5 text-accent-ink"
                >
                  <span className="whitespace-nowrap font-mono text-[9px] font-bold uppercase leading-none tracking-[0.12em] [writing-mode:vertical-rl]">
                    Code card
                  </span>
                </span>
                <ChevronDown
                  size={13}
                  strokeWidth={2.6}
                  aria-hidden="true"
                  className={`absolute bottom-2 left-1/2 z-10 -translate-x-1/2 transition-transform duration-300 ${
                    codeOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Floating label, top right */}
              <div className="animate-float absolute -top-5 right-0 z-20 flex items-center gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-soft backdrop-blur sm:-right-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-ink">
                  <Palette size={18} strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-sm font-extrabold leading-tight">Learn × Build</span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    One step at a time
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div className="mt-14 flex justify-center lg:mt-6" {...fadeUp(0.95)}>
          <a
            href="#work"
            className="group inline-flex flex-col items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
          >
            Scroll to explore
            <span className="block h-8 w-px overflow-hidden bg-line">
              <motion.span
                className="block h-4 w-px bg-ink"
                animate={{ y: ['-110%', '220%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
