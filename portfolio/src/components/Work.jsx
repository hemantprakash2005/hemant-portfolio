import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio';
import ProjectModal from './ProjectModal';
import Reveal from './Reveal';
import { sortByTime } from '../utils/sortByTime';
import { toCategories } from '../utils/categories';

const EASE = [0.22, 1, 0.36, 1];

export default function Work() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const publishedProjects = projects.filter((project) => project.visible !== false);
  const orderedProjects = sortByTime(publishedProjects);
  const filters = [
    'All',
    ...new Set(orderedProjects.flatMap((project) => toCategories(project.category))),
  ];
  const shownProjects =
    filter === 'All'
      ? orderedProjects
      : orderedProjects.filter((project) => toCategories(project.category).includes(filter));

  const projectYears = publishedProjects
    .map((project) => Number(project.year))
    .filter((year) => Number.isFinite(year));
  const yearRange = projectYears.length
    ? `${Math.min(...projectYears)} — ${Math.max(...projectYears)}`
    : '';

  return (
    <section id="work" className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Selected work</p>
            <h2 className="display-title mt-5 text-[clamp(2.7rem,5.8vw,5.2rem)]">
              Work that makes life <span className="italic text-accent-2">a little easier.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:justify-self-end" delay={0.1}>
            <p className="max-w-md text-[1.02rem] leading-relaxed text-muted">
              A few projects I am proud of — each one a mix of clear thinking, careful design, and
              clean code. Open a case study to see how it came together.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {String(publishedProjects.length).padStart(2, '0')} projects
              {yearRange ? ` · ${yearRange}` : ''}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center gap-2 sm:mt-12" delay={0.05}>
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {filters.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(item)}
                  className={`relative rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors duration-300 ${
                    isActive
                      ? 'border-ink text-bg'
                      : 'border-line text-muted hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
          <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:block">
            Showing {String(shownProjects.length).padStart(2, '0')} of {String(publishedProjects.length).padStart(2, '0')}
          </span>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {shownProjects.map((project, index) => {
              const categories = toCategories(project.category);
              const tech = Array.isArray(project.tech) ? project.tech.filter(Boolean) : [];
              return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE, delay: index * 0.04 }}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Open case study: ${project.title}`}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface text-left transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-soft"
                >
                  {project.image ? (
                    <div className="relative h-[250px] shrink-0 overflow-hidden sm:h-[310px] lg:h-[338px]">
                      <img
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none';
                        }}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink shadow-soft transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-ink group-hover:text-bg">
                        <ArrowUpRight size={19} strokeWidth={2.1} />
                      </span>
                      <div className="absolute bottom-5 left-5 z-10 flex flex-wrap gap-1.5">
                        {categories.map((category) => (
                          <span
                            key={category}
                            className="rounded-full border border-line bg-surface/90 px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    {!project.image && categories.length ? (
                      <div className="mb-3 flex flex-wrap gap-1.5">
                        {categories.map((category) => (
                          <span key={category} className="tag">
                            {category}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[2rem] leading-none tracking-[-0.02em] sm:text-[2.35rem]">
                        {project.title}
                      </h3>
                      {project.year ? (
                        <span className="mt-1 shrink-0 font-mono text-[10px] tracking-[0.12em] text-muted">
                          {project.year}
                        </span>
                      ) : null}
                    </div>
                    {project.tagline ? (
                      <p className="mt-2.5 text-[0.97rem] leading-relaxed text-muted">{project.tagline}</p>
                    ) : null}

                    <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
                      {tech.length ? (
                        <div className="flex flex-wrap gap-1.5">
                          {tech.slice(0, 3).map((item) => (
                            <span key={item} className="tag">
                              {item}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink transition-colors group-hover:text-accent-2">
                        View case study
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7" delay={0.05}>
          <p className="text-sm text-muted">
            Want to see more? Ask me about the code, the design choices, or the bugs I fixed along
            the way.
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-accent-2"
          >
            Get in touch
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}
