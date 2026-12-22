import { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, GraduationCap, Palette } from 'lucide-react';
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
  const heroLabel = profile.heroHeadline.lines
    .flat()
    .map((part) => part.text)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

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
      className="relative overflow-hidden pb-8 pt-28 sm:pt-32 lg:pb-6 lg:pt-24"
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

        <h1
          aria-label={heroLabel}
          className="mt-7 font-display text-[clamp(2.6rem,8.6vw,7.5rem)] leading-[0.86] tracking-[-0.035em] sm:mt-8 lg:mt-6"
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

        <div className="mt-10 grid items-center gap-12 lg:mt-7 lg:grid-cols-12 lg:gap-8">
          {/* Intro, calls to action, and current course */}
          <motion.div className="lg:col-span-6" {...fadeUp(0.55)}>
            <p className="max-w-xl text-[1.02rem] leading-relaxed text-muted sm:text-[1.1rem]">
              {profile.heroIntro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-primary">
                See my projects
                <ArrowUpRight size={17} strokeWidth={2.2} />
              </a>
              <a href="#contact" className="btn-outline">
                Get in touch
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-accent-ink">
                <GraduationCap size={17} strokeWidth={2} />
              </span>
              <p className="text-sm font-bold leading-snug text-ink">
                {profile.educationLine}
              </p>
            </div>
          </motion.div>

          {/* Code-window composition */}
          <motion.div
            className="relative mx-auto h-[380px] w-full max-w-[570px] sm:h-[372px] lg:col-span-6 lg:mx-0 lg:justify-self-end"
            {...fadeUp(0.7)}
          >
            {/* Rotating "open to internships" seal */}
            <div className="absolute left-0 top-0 z-20 grid h-[96px] w-[96px] place-items-center rounded-full border border-line bg-surface shadow-soft sm:-left-2 sm:h-[112px] sm:w-[112px]">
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
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-accent-ink">
                <ArrowUpRight size={18} strokeWidth={2.2} />
              </span>
            </div>

            {/* Editor window */}
            <div className="cover-window absolute inset-x-0 top-12 rounded-[26px] border border-line bg-surface p-2 shadow-soft sm:left-12 sm:right-0 sm:top-14">
              <div className="flex items-center gap-2 py-2.5 pl-[4.4rem] pr-3 sm:px-3">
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

              <pre className="no-scrollbar overflow-x-auto rounded-[18px] bg-[#11150f] p-4 font-mono text-[11.5px] leading-[1.95] text-[#e9e8df] sm:p-5 sm:text-[13px]">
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
            </div>

            {/* Floating label, bottom left */}
            <div className="animate-float absolute bottom-1 left-0 z-20 flex items-center gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-soft backdrop-blur sm:bottom-2 sm:left-3">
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

            {/* Small floating chip, top right */}
            <div className="animate-float-delay absolute -top-1 right-1 z-20 hidden items-center gap-2 rounded-full border border-line bg-surface/95 px-3.5 py-2 shadow-soft backdrop-blur sm:flex">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.1em]">
                Open to internships
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div className="mt-12 flex justify-center lg:mt-9" {...fadeUp(0.95)}>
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
