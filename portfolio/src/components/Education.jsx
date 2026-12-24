import { GraduationCap, Sparkles } from "lucide-react";
import { achievements, education } from "../data/portfolio";
import Reveal from "./Reveal";
import { sortByTime } from "../utils/sortByTime";

export default function Education() {
  const orderedEducation = sortByTime(education);

  return (
    <section
      id="education"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-accent/20 blur-[110px]"
      />

      <div className="section-shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">Education</p>
            <h2 className="display-title mt-5 text-[clamp(2.7rem,5.6vw,5rem)]">
              The classroom side of{" "}
              <span className="italic text-accent-2">my journey.</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:justify-self-end" delay={0.1}>
            <p className="max-w-md text-[1.02rem] leading-relaxed text-muted">
              Where I study, what I am learning, and the subjects and
              activities.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-4 lg:col-span-8">
            {orderedEducation.map((item, index) => (
              <Reveal
                key={`${item.degree}-${item.school}`}
                delay={index * 0.07}
              >
                <article className="group rounded-[28px] border border-line bg-surface p-6 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-soft sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent text-accent-ink">
                        <GraduationCap size={21} strokeWidth={2} />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-2">
                          {item.period}
                        </p>
                        <h3 className="mt-2 font-display text-[1.9rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.3rem]">
                          {item.degree}
                        </h3>
                        <p className="mt-2 text-sm font-extrabold tracking-tight">
                          {item.school}
                        </p>
                        {item.location ? (
                          <p className="mt-0.5 text-sm text-muted">
                            {item.location}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    {item.score ? (
                      <span className="tag border-ink/25 text-ink">
                        {item.score}
                      </span>
                    ) : null}
                  </div>

                  {item.details ? (
                    <p className="mt-5 text-[0.95rem] leading-relaxed text-muted sm:pl-16">
                      {item.details}
                    </p>
                  ) : null}

                  {item.coursework?.length ? (
                    <div className="mt-4 flex flex-wrap gap-1.5 sm:pl-16">
                      {item.coursework.map((course) => (
                        <span key={course} className="tag">
                          {course}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="lg:col-span-4">
            <aside className="relative h-full overflow-hidden rounded-[28px] bg-accent p-6 text-accent-ink sm:p-8">
              <Sparkles
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-28 w-28 opacity-15"
                strokeWidth={1}
              />
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-ink/65">
                Beyond the classroom
              </p>
              <h3 className="mt-3 font-display text-[2.2rem] leading-[0.98] tracking-[-0.02em]">
                Learning that <span className="italic">sticks.</span>
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-accent-ink/70">
                Hackathons, workshops, and club work are where I test new skills
                with real people.
              </p>
              <ul className="mt-6 space-y-3.5">
                {achievements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-bold leading-snug"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-ink/60"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
