import { ArrowUpRight } from 'lucide-react';
import { experience } from '../data/portfolio';
import Reveal from './Reveal';
import { sortByTime } from '../utils/sortByTime';

export default function Experience() {
  const orderedExperience = sortByTime(experience);

  return (
    <section id="experience" className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Experience &amp; activities</p>
            <h2 className="display-title mt-5 text-[clamp(2.7rem,5.6vw,5rem)]">
              Learning by doing, <span className="italic text-accent-2">one step at a time.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:justify-self-end" delay={0.1}>
            <p className="max-w-md text-[1.02rem] leading-relaxed text-muted">
              Internships, campus clubs, and hackathons where I practised real teamwork and
              shipped my first projects.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 space-y-4 sm:mt-16">
          {orderedExperience.map((job, index) => (
            <Reveal key={`${job.company}-${job.period}`} delay={index * 0.05}>
              <li className="group relative grid gap-5 overflow-hidden rounded-[28px] border border-line bg-surface p-6 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-soft sm:p-8 lg:grid-cols-12 lg:gap-8">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-8 h-14 w-[3px] rounded-r-full bg-accent-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="lg:col-span-3">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-2">
                    {job.period}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="tag">{job.type}</span>
                    <span className="tag">{job.location}</span>
                  </div>
                  <p className="mt-5 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted lg:block">
                    Chapter {String(index + 1).padStart(2, '0')} / {String(orderedExperience.length).padStart(2, '0')}
                  </p>
                </div>

                <div className="lg:col-span-9">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-display text-[2rem] leading-none tracking-[-0.02em] sm:text-[2.5rem]">
                      {job.role}
                    </h3>
                    <p className="shrink-0 text-sm font-extrabold tracking-tight text-ink">
                      {job.company}
                    </p>
                  </div>

                  <p className="mt-4 max-w-3xl leading-relaxed text-muted">{job.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {job.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3 text-[0.95rem] leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                    {job.tech.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.05} className="mt-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-contrast p-6 text-contrast-ink sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">
                What’s next
              </p>
              <p className="mt-2 max-w-xl font-display text-[2rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.5rem]">
                I’m open to internships and entry-level projects.
              </p>
            </div>
            <a href="#contact" className="btn-accent shrink-0">
              Let’s talk
              <ArrowUpRight size={17} strokeWidth={2.2} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
