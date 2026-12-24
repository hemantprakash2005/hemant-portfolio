import {
  ArrowUpRight,
  Award,
  Code2,
  Database,
  MonitorSmartphone,
  PenTool,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { certifications, exploring, skillGroups } from '../data/portfolio';
import Reveal from './Reveal';
import { sortByTime } from '../utils/sortByTime';

const icons = { Code2, MonitorSmartphone, Database, PenTool, Server, Wrench };

export default function Toolkit() {
  const orderedCertifications = sortByTime(certifications, (cert) => cert.year);

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-surface/40 py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-accent/20 blur-[110px]"
      />

      <div className="section-shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Skills</p>
            <h2 className="display-title mt-5 text-[clamp(2.7rem,5.6vw,5rem)]">
              Tools I use to <span className="italic text-accent-2">learn and build.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:justify-self-end" delay={0.1}>
            <p className="max-w-md text-[1.02rem] leading-relaxed text-muted">
              The languages, frameworks, and tools I have used in coursework and projects. I am
              adding new ones every semester.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {skillGroups.map((group, index) => {
              const Icon = icons[group.icon] || Sparkles;
              return (
                <Reveal key={group.title} delay={index * 0.06}>
                  <div className="group h-full rounded-[26px] border border-line bg-surface p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-ink/25 sm:p-7">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-bg text-ink transition-colors duration-500 group-hover:border-transparent group-hover:bg-accent group-hover:text-accent-ink">
                        <Icon size={19} strokeWidth={2} />
                      </span>
                      <h3 className="text-lg font-extrabold tracking-tight">{group.title}</h3>
                      <span className="ml-auto font-mono text-[10px] text-muted">
                        {String(group.items.length).padStart(2, '0')}
                      </span>
                    </div>

                    <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 min-[420px]:grid-cols-2">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm text-muted">
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rounded-full bg-accent-2"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <Reveal delay={0.08}>
              <div className="rounded-[26px] border border-line bg-surface p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-accent-ink">
                    <Award size={20} strokeWidth={2} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Certifications &amp; courses
                  </span>
                </div>

                <ul className="mt-6 space-y-4">
                  {orderedCertifications.map((cert) => {
                    const body = (
                      <>
                        <span className="block">
                          <span className="block text-sm font-extrabold leading-snug">
                            {cert.title}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-muted">
                            {cert.issuer}
                            {cert.year ? ` · ${cert.year}` : ''}
                          </span>
                        </span>
                        {cert.link ? (
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-accent-2"
                          />
                        ) : null}
                      </>
                    );

                    return (
                      <li
                        key={`${cert.title}-${cert.year}`}
                        className="border-b border-line pb-4 last:border-b-0 last:pb-0"
                      >
                        {cert.link ? (
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="group flex items-start justify-between gap-3"
                          >
                            {body}
                          </a>
                        ) : (
                          <div className="group flex items-start justify-between gap-3">{body}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="relative h-full overflow-hidden rounded-[26px] bg-accent p-6 text-accent-ink sm:p-7">
                <Sparkles
                  aria-hidden="true"
                  className="absolute -right-4 -top-4 h-28 w-28 opacity-15"
                  strokeWidth={1}
                />
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-ink/65">
                  Currently exploring
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {exploring.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-accent-ink/20 px-3 py-1.5 text-sm font-bold"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-5 max-w-xs text-sm font-medium leading-relaxed text-accent-ink/70">
                  Always learning one new thing. It keeps the work fresh and the ideas honest.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
