import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/portfolio';
import Reveal from './Reveal';

const EASE = [0.22, 1, 0.36, 1];
const AUTO_MS = 7000;

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction >= 0 ? 56 : -56 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -40 : 40,
    transition: { duration: 0.28, ease: 'easeIn' },
  }),
};

export default function Testimonials() {
  const [[index, direction], setSlide] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = testimonials.length;
  const current = testimonials[index] ?? testimonials[0];

  const goTo = (nextIndex) => {
    if (nextIndex === index) return;
    setSlide([(nextIndex + count) % count, nextIndex > index ? 1 : -1]);
  };

  const paginate = (step) => {
    setSlide(([currentIndex]) => [(currentIndex + step + count) % count, step]);
  };

  // Auto-advance, but stop while the visitor is reading, hovering, or using reduced motion.
  useEffect(() => {
    if (paused || reduceMotion || count === 0) return undefined;
    const timer = window.setInterval(() => {
      setSlide(([currentIndex]) => [(currentIndex + 1) % count, 1]);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, count, index]);

  // Set `testimonials = []` in portfolio.js to hide this section until you have real quotes.
  if (count === 0) return null;

  return (
    <section
      aria-labelledby="testimonials-title"
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Kind words</p>
            <h2
              id="testimonials-title"
              className="display-title mt-5 text-[clamp(2.7rem,5.6vw,5rem)]"
            >
              What teammates and mentors <span className="italic text-accent-2">say.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:justify-self-end" delay={0.1}>
            <p className="max-w-md text-[1.02rem] leading-relaxed text-muted">
              A few notes from people I have worked with in class projects, hackathons, and campus
              activities.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-10 sm:mt-12">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
            }}
            className="relative overflow-hidden rounded-[32px] bg-contrast p-6 text-contrast-ink sm:p-10 lg:p-14"
          >
            <Quote
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-36 w-36 rotate-[-8deg] opacity-[0.07] sm:h-48 sm:w-48"
              strokeWidth={1}
            />

            <div className="relative flex min-h-[330px] flex-col sm:min-h-[290px] lg:min-h-[260px]">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.figure
                  key={index}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                  className="flex flex-1 flex-col justify-between"
                >
                  <div>
                    <blockquote className="max-w-4xl font-display text-[1.75rem] leading-[1.1] tracking-[-0.015em] sm:text-[2.3rem] lg:text-[2.75rem]">
                      “{current.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-7 flex items-center gap-3.5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent font-mono text-xs font-bold text-accent-ink">
                      {current.initials}
                    </span>
                    <span>
                      <span className="block text-[0.95rem] font-extrabold leading-tight">
                        {current.name}
                      </span>
                      <span className="mt-1 block text-sm opacity-65">
                        {current.title}, {current.company}
                      </span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="relative mt-7 flex items-center justify-between gap-4 border-t border-contrast-ink/15 pt-6">
              <div className="flex items-center gap-1.5" role="group" aria-label="Choose a testimonial">
                {testimonials.map((item, dotIndex) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-current={dotIndex === index ? 'true' : undefined}
                    aria-label={`Show testimonial from ${item.name}`}
                    onClick={() => goTo(dotIndex)}
                    className="grid h-7 place-items-center px-0.5"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        dotIndex === index
                          ? 'w-8 bg-accent'
                          : 'w-3 bg-contrast-ink/25 hover:bg-contrast-ink/50'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="mr-2 font-mono text-[10px] tracking-[0.16em] opacity-60">
                  {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  aria-label="Previous testimonial"
                  className="grid h-10 w-10 place-items-center rounded-full border border-contrast-ink/20 transition-colors duration-200 hover:bg-contrast-ink hover:text-contrast"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => paginate(1)}
                  aria-label="Next testimonial"
                  className="grid h-10 w-10 place-items-center rounded-full border border-contrast-ink/20 transition-colors duration-200 hover:bg-contrast-ink hover:text-contrast"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
