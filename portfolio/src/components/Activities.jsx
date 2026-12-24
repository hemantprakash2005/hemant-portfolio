import { Briefcase, Users } from 'lucide-react';
import { coCurricular, responsibilities } from '../data/portfolio';
import Reveal from './Reveal';
import { sortByTime } from '../utils/sortByTime';

export default function Activities() {
  const orderedResponsibilities = sortByTime(responsibilities);
  const orderedCoCurricular = sortByTime(coCurricular);

  return (
    <section
      id="activities"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-accent/20 blur-[110px]"
      />

      <div className="section-shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Beyond coursework</p>
            <h2 className="display-title mt-5 text-[clamp(2.7rem,5.6vw,5rem)]">
              Activities and <span className="italic text-accent-2">responsibilities.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:justify-self-end" delay={0.1}>
            <p className="max-w-md text-[1.02rem] leading-relaxed text-muted">
              Co-curricular activities and the positions I hold in campus clubs and events.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <Reveal className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-accent-ink">
                <Briefcase size={19} strokeWidth={2} />
              </span>
              <h3 className="text-lg font-extrabold tracking-tight">Positions of responsibility</h3>
            </Reveal>

            <ol className="mt-6 space-y-4">
              {orderedResponsibilities.map((item, index) => (
                <Reveal key={`${item.role}-${item.organisation}-${item.period}`} delay={index * 0.06}>
                  <li className="group rounded-[28px] border border-line bg-surface p-6 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-soft sm:p-7">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-2">
                      {item.period}
                    </p>
                    <h4 className="mt-3 font-display text-[1.9rem] leading-[1.02] tracking-[-0.02em]">
                      {item.role}
                    </h4>
                    <p className="mt-2 text-sm font-extrabold tracking-tight">{item.organisation}</p>
                    {item.location ? (
                      <p className="mt-0.5 text-sm text-muted">{item.location}</p>
                    ) : null}
                    {item.summary ? (
                      <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{item.summary}</p>
                    ) : null}
                    {item.highlights?.length ? (
                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-[0.9rem] leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <Reveal className="flex items-center gap-3" delay={0.05}>
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-surface text-ink">
                <Users size={19} strokeWidth={2} />
              </span>
              <h3 className="text-lg font-extrabold tracking-tight">Co-curricular activities</h3>
            </Reveal>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {orderedCoCurricular.map((item, index) => (
                <Reveal
                  key={`${item.title}-${item.organisation}-${item.period}`}
                  delay={0.08 + index * 0.06}
                  className={
                    orderedCoCurricular.length % 2 === 1 &&
                    index === orderedCoCurricular.length - 1
                      ? 'sm:col-span-2'
                      : undefined
                  }
                >
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/70 p-4 transition-[border-color,transform,box-shadow,background-color] duration-500 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-surface hover:shadow-soft sm:p-5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 bg-accent-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-2">
                        {item.period}
                      </p>
                      <span
                        aria-hidden="true"
                        className="font-mono text-[10px] font-medium text-muted/60"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-[0.98rem] font-bold leading-snug tracking-tight">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-ink">
                      {item.organisation}
                      {item.location ? (
                        <span className="font-normal text-muted"> · {item.location}</span>
                      ) : null}
                    </p>
                    {item.summary ? (
                      <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
                        {item.summary}
                      </p>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
