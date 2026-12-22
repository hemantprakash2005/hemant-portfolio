// CSS-only project artwork. Each project picks a style with its `cover` value in portfolio.js.

const TONES = {
  dashboard: { bg: '#c9f65a', panel: '#f8faef', ink: '#11150c', soft: 'rgba(17,21,12,.08)', line: 'rgba(17,21,12,.1)' },
  editorial: { bg: '#ff8a6b', panel: '#fff5ef', ink: '#2a1009', soft: 'rgba(42,16,9,.12)', line: 'rgba(42,16,9,.18)' },
  analytics: { bg: '#586bff', panel: '#0c1124', ink: '#eef0ff', soft: 'rgba(255,255,255,.1)', line: 'rgba(255,255,255,.1)' },
  kanban: { bg: '#131813', panel: '#0f140f', ink: '#f3f4ec', soft: 'rgba(255,255,255,.08)', line: 'rgba(255,255,255,.1)' },
};

function DashboardCover({ tone }) {
  const bars = [36, 52, 44, 66, 50, 82, 60, 94];
  return (
    <>
      <div className="absolute -right-12 -top-14 h-44 w-44 rounded-full border-[26px] border-black/10" />
      <div className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-white/25 blur-2xl" />

      <div
        className="cover-window absolute inset-x-5 bottom-[-26px] top-9 overflow-hidden rounded-t-2xl shadow-[0_24px_55px_-20px_rgba(0,0,0,.45)] sm:inset-x-8 sm:top-11"
        style={{ background: tone.panel, color: tone.ink }}
      >
        <div className="flex items-center gap-2 border-b px-4 py-2.5" style={{ borderColor: tone.line }}>
          <span className="flex gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff8a6b]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9f65a]" />
            <span className="h-1.5 w-1.5 rounded-full opacity-25" style={{ background: tone.ink }} />
          </span>
          <span
            className="mx-auto hidden rounded-md px-3 py-0.5 font-mono text-[8px] opacity-60 sm:block"
            style={{ background: tone.soft }}
          >
            campusconnect.college/events
          </span>
          <span className="ml-auto h-4 w-4 rounded-full bg-[#ff8a6b]/80 sm:ml-0" />
        </div>

        <div className="grid h-[calc(100%-35px)] grid-cols-[38px_1fr] sm:grid-cols-[52px_1fr]">
          <div
            className="flex flex-col items-center gap-3 border-r px-2 pt-4"
            style={{ borderColor: tone.line, background: tone.soft }}
          >
            <span
              className="grid h-6 w-6 place-items-center rounded-lg text-[9px] font-black"
              style={{ background: tone.ink, color: tone.panel }}
            >
              C
            </span>
            {[70, 48, 48, 48].map((width, index) => (
              <span
                key={index}
                className="h-1.5 rounded-full"
                style={{
                  width: `${width}%`,
                  background: index === 0 ? '#d94e28' : tone.ink,
                  opacity: index === 0 ? 1 : 0.18,
                }}
              />
            ))}
          </div>

          <div className="px-3.5 pt-3 sm:px-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[9px] opacity-55">Good morning!</p>
                <p className="mt-0.5 text-[10px] font-semibold opacity-70">Events this week</p>
                <p className="text-[22px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[26px]">
                  12 <span className="text-[11px] font-bold opacity-50">on campus</span>
                </p>
              </div>
              <span className="rounded-full bg-[#c9f65a] px-2 py-1 text-[8px] font-extrabold text-[#131a05]">
                +3 new
              </span>
            </div>

            <div className="mt-2.5 flex h-[58px] items-end gap-1.5 sm:mt-3 sm:h-[72px]">
              {bars.map((height, index) => (
                <span
                  key={index}
                  className="cover-bar flex-1 rounded-t-[4px]"
                  style={{
                    height: `${height}%`,
                    background: index === 5 ? '#161b12' : 'rgba(17,21,12,.13)',
                  }}
                />
              ))}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg px-2.5 py-2" style={{ background: tone.soft }}>
                <p className="text-[8px] opacity-55">Next event</p>
                <p className="text-[11px] font-bold">Tech Talk · Fri</p>
              </div>
              <div className="rounded-lg px-2.5 py-2" style={{ background: tone.soft }}>
                <p className="text-[8px] opacity-55">Club posts</p>
                <p className="text-[11px] font-bold">4 new this week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function EditorialCover({ tone }) {
  return (
    <>
      <div className="absolute -left-12 bottom-[-70px] h-48 w-48 rounded-full border-[24px] border-black/10" />

      <div className="absolute inset-x-5 top-5 sm:inset-x-7 sm:top-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p
              className="font-display text-[2.35rem] leading-[0.8] tracking-[-0.04em] sm:text-[3.2rem]"
              style={{ color: tone.ink }}
            >
              Campus
              <br />
              <span className="italic text-[#fff5ef]">Fest.</span>
            </p>
            <p
              className="mt-2 font-mono text-[8px] uppercase tracking-[0.18em]"
              style={{ color: tone.ink, opacity: 0.65 }}
            >
              Annual cultural fest — 2025
            </p>
          </div>
          <span
            className="mr-11 rounded-full border px-3 py-1 font-mono text-[8px] uppercase tracking-[0.12em] sm:mr-12"
            style={{ borderColor: tone.line, color: tone.ink }}
          >
            Explore events
          </span>
        </div>
      </div>

      <div className="absolute bottom-[-8px] right-4 h-[55%] w-[62%] sm:right-8 sm:h-[60%] sm:w-[58%]">
        {/* Back photo: green hills */}
        <div
          className="cover-window absolute bottom-0 right-0 h-[82%] w-[66%] rotate-[5deg] overflow-hidden rounded-xl border-[5px] border-white shadow-xl transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-[7deg]"
          style={{ background: 'linear-gradient(155deg,#1c2a20 0%,#587955 48%,#e0d8a8 100%)' }}
        >
          <span className="absolute right-3 top-3 h-7 w-7 rounded-full bg-[#ffe7a8]/85" />
          <svg viewBox="0 0 200 130" preserveAspectRatio="none" className="absolute bottom-0 w-full" aria-hidden="true">
            <path d="M0 92C40 58 70 84 108 64s62-2 92 22v44H0Z" fill="#223b2d" />
            <path d="M0 112c48-28 92-6 132-16s48-6 68 4v30H0Z" fill="#13251b" />
          </svg>
        </div>

        {/* Front photo: warm portrait */}
        <div
          className="cover-window absolute bottom-3 left-0 h-[86%] w-[60%] -rotate-[7deg] overflow-hidden rounded-xl border-[5px] border-white shadow-[0_22px_45px_-16px_rgba(42,16,9,.55)] transition-transform duration-700 group-hover:-translate-y-3 group-hover:-rotate-[9deg]"
          style={{ background: 'linear-gradient(160deg,#2b1712 0%,#ad5239 50%,#f5cb8c 100%)' }}
        >
          <span className="absolute right-4 top-5 h-9 w-9 rounded-full bg-[#ffe1ad]/90 blur-[0.5px]" />
          <svg viewBox="0 0 200 130" preserveAspectRatio="none" className="absolute bottom-0 w-full" aria-hidden="true">
            <path d="M0 90c38-26 64-12 96-30s66-10 104 12v58H0Z" fill="#3a1b13" />
            <path d="M0 112c44-20 84 4 128-8s52-2 72 8v18H0Z" fill="#1e0e0a" />
          </svg>
        </div>
      </div>
    </>
  );
}

function AnalyticsCover({ tone }) {
  return (
    <>
      <div className="absolute -left-10 top-10 h-44 w-44 rounded-full border-[22px] border-white/10" />
      <div className="absolute -right-12 bottom-0 h-40 w-40 rounded-full bg-[#c9f65a]/20 blur-2xl" />

      <div className="absolute inset-x-4 bottom-[-20px] top-9 sm:inset-x-7 sm:top-10">
        <div
          className="cover-window h-full overflow-hidden rounded-t-2xl border border-white/10 p-4 shadow-2xl sm:p-5"
          style={{ background: tone.panel, color: tone.ink }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#c9f65a]" />
              <span className="text-[10px] font-bold tracking-wide">StudySync</span>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-white/[0.07] p-0.5 font-mono text-[8px]">
              <span className="rounded-full px-2 py-0.5 text-white/50">Day</span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 font-semibold">Week</span>
              <span className="rounded-full px-2 py-0.5 text-white/50">Month</span>
            </div>
          </div>

          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/45">
                Time focused this week
              </p>
              <p className="mt-1 text-[24px] font-extrabold leading-none tracking-[-0.03em] sm:text-[28px]">
                18.5 <span className="text-[14px] font-bold text-white/55">hrs</span>
              </p>
            </div>
            <span className="rounded-full bg-[#c9f65a]/15 px-2 py-1 text-[9px] font-bold text-[#c9f65a]">
              ↑ 22%
            </span>
          </div>

          <div className="relative mt-2">
            <svg viewBox="0 0 420 120" preserveAspectRatio="none" className="h-[78px] w-full sm:h-[92px]" aria-hidden="true">
              <defs>
                <linearGradient id="study-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#c9f65a" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#c9f65a" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="rgba(255,255,255,.07)" strokeWidth="1">
                <line x1="0" x2="420" y1="30" y2="30" />
                <line x1="0" x2="420" y1="64" y2="64" />
                <line x1="0" x2="420" y1="98" y2="98" />
              </g>
              <path
                d="M0 96C28 90 40 72 66 76S100 96 126 68 168 44 196 54 236 80 262 56 304 22 334 34 382 24 420 8V120H0Z"
                fill="url(#study-area)"
              />
              <path
                className="cover-dash"
                d="M0 96C28 90 40 72 66 76S100 96 126 68 168 44 196 54 236 80 262 56 304 22 334 34 382 24 420 8"
                fill="none"
                stroke="#c9f65a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="334" cy="34" r="5" fill="#0c1124" stroke="#c9f65a" strokeWidth="3" />
            </svg>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pl-14 pt-3 text-[9px] sm:pl-16">
            <div>
              <p className="text-white/45">Sessions</p>
              <p className="mt-0.5 text-[11px] font-bold">14</p>
            </div>
            <div>
              <p className="text-white/45">Avg. session</p>
              <p className="mt-0.5 text-[11px] font-bold">52 min</p>
            </div>
            <div>
              <p className="text-white/45">Streak</p>
              <p className="mt-0.5 text-[11px] font-bold">9 days</p>
            </div>
          </div>
        </div>

        <div className="animate-float absolute -right-1 bottom-9 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#171d36]/95 px-3 py-2 text-white shadow-2xl backdrop-blur sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c9f65a] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c9f65a]" />
          </span>
          <span className="font-mono text-[9px]">Live · Focus timer running</span>
        </div>
      </div>
    </>
  );
}

function KanbanCover({ tone }) {
  const columns = [
    {
      name: 'Backlog',
      count: 3,
      dot: '#8ea0ff',
      cards: [
        { title: 'Reading list', tag: 'study', color: '#8ea0ff' },
        { title: 'Lab record', tag: 'lab', color: '#ffb057' },
      ],
    },
    {
      name: 'In progress',
      count: 2,
      dot: '#ffb057',
      cards: [
        { title: 'DBMS sheet', tag: 'due Fri', color: '#ff9278', active: true },
        { title: 'Group slides', tag: 'team', color: '#c9f65a' },
      ],
    },
    {
      name: 'Done',
      count: 8,
      dot: '#c9f65a',
      cards: [
        { title: 'Maths notes', tag: 'done', color: '#c9f65a' },
        { title: 'Quiz 3', tag: 'done', color: '#c9f65a' },
      ],
    },
  ];

  return (
    <>
      <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-[#c9f65a]/10 blur-2xl" />
      <div className="absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[#586bff]/20 blur-2xl" />

      <div
        className="cover-window absolute inset-x-4 bottom-[-20px] top-9 overflow-hidden rounded-t-2xl border shadow-2xl sm:inset-x-7 sm:top-10"
        style={{ background: tone.panel, borderColor: tone.line, color: tone.ink }}
      >
        <div className="flex items-center gap-2 border-b px-4 py-2.5" style={{ borderColor: tone.line }}>
          <span className="flex gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff8a6b]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffd98a]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#c9f65a]" />
          </span>
          <span className="ml-2 truncate font-mono text-[8px] text-white/45">
            taskflow / semester-5
          </span>
          <span className="ml-auto rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[8px] text-white/55">
            ⌘ K
          </span>
        </div>

        <div className="grid h-[calc(100%-35px)] grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4">
          {columns.map((column) => (
            <div key={column.name} className="min-w-0">
              <div className="mb-2.5 flex items-center justify-between gap-1 px-0.5">
                <span className="flex items-center gap-1.5 truncate text-[8.5px] font-bold text-white/75 sm:text-[9.5px]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: column.dot }} />
                  {column.name}
                </span>
                <span className="font-mono text-[8px] text-white/35">{column.count}</span>
              </div>

              <div className="flex flex-col gap-2">
                {column.cards.map((card) => (
                  <div
                    key={card.title}
                    className={`cover-kanban-card rounded-lg border p-2 sm:p-2.5 ${
                      card.active ? 'border-[#c9f65a]/50 bg-[#1d251d]' : 'border-white/[0.08] bg-[#192019]'
                    }`}
                  >
                    <span
                      className="inline-block rounded px-1.5 py-0.5 font-mono text-[7px] font-semibold uppercase tracking-wide"
                      style={{ background: `${card.color}22`, color: card.color }}
                    >
                      {card.tag}
                    </span>
                    <p className="mt-1.5 truncate text-[9px] font-semibold leading-tight text-white/90 sm:text-[10px]">
                      {card.title}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="flex -space-x-1">
                        <span className="h-3 w-3 rounded-full border border-[#192019] bg-[#ff8a6b]" />
                        <span className="h-3 w-3 rounded-full border border-[#192019] bg-[#8ea0ff]" />
                      </span>
                      <span className="font-mono text-[7px] text-white/35">2/4</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const COVERS = {
  dashboard: DashboardCover,
  editorial: EditorialCover,
  analytics: AnalyticsCover,
  kanban: KanbanCover,
};

export default function ProjectCover({ variant = 'dashboard' }) {
  const tone = TONES[variant] || TONES.dashboard;
  const Artwork = COVERS[variant] || DashboardCover;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      style={{ background: tone.bg, color: tone.ink }}
    >
      <Artwork tone={tone} />
    </div>
  );
}
