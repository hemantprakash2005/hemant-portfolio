import React from "react";
import ExperienceCard from "./ExperienceCard";

const formatMonth = (date) =>
  date.toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });

const isPresentRole = (endDate) =>
  !endDate || String(endDate).toLowerCase() === "present";

const getEffectiveEndDate = (endDate) =>
  isPresentRole(endDate) ? new Date() : new Date(endDate);

const getMonthsBetween = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = getEffectiveEndDate(endDate);

  const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
  const limit = new Date(end.getFullYear(), end.getMonth(), 1);
  const months = [];

  while (cursor <= limit) {
    months.push(formatMonth(cursor));
    cursor.setMonth(cursor.getMonth() + 1);
  }

  return months.reverse();
};

const getCondensedMonths = (months) => {
  if (months.length <= 5) {
    return months.map((month) => ({ type: "month", label: month }));
  }

  return [
    { type: "month", label: months[0], position: "latest" },
    { type: "dots", label: "•••" },
    { type: "month", label: months[months.length - 1], position: "oldest" },
  ];
};

const ExperienceTimeline = ({ items }) => {
  return (
    <div className="relative w-full max-w-7xl mx-auto">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-10 left-8 h-52 w-52 rounded-full bg-emerald-500/10 blur-3xl"></div>
        <div className="absolute top-1/3 right-10 h-60 w-60 rounded-full bg-green-400/10 blur-3xl"></div>
      </div>

      {items.map((exp, index) => {
        const endYear = getEffectiveEndDate(exp.endDate).getFullYear();
        const prevEndYear =
          index > 0
            ? getEffectiveEndDate(items[index - 1].endDate).getFullYear()
            : null;
        const showYearCircle = index === 0 || endYear !== prevEndYear;
        const months = getMonthsBetween(exp.startDate, exp.endDate);
        const displayMonths = getCondensedMonths(months);
        const currentRole = isPresentRole(exp.endDate);

        return (
          <div
            key={`${exp.title}-${index}`}
            className="group relative mb-10 sm:mb-14 md:mb-16"
          >
            {/* Mobile duration strip */}
            <div className="md:hidden ml-[2.1rem] mr-0 mb-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl px-3 py-2 shadow-[0_8px_25px_rgba(0,0,0,0.3)]">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                    currentRole
                      ? "text-emerald-200 border-emerald-300/50 bg-emerald-400/20"
                      : "text-slate-200 border-slate-300/35 bg-slate-300/10"
                  }`}
                >
                  {currentRole ? "Current" : "Completed"}
                </span>
                <span className="text-[10px] text-gray-300">
                  {months.length} month{months.length > 1 ? "s" : ""}
                </span>
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {displayMonths.map((item, monthIndex) =>
                  item.type === "dots" ? (
                    <span
                      key={`${exp.title}-mobile-month-${monthIndex}`}
                      className="shrink-0 text-[11px] leading-none px-1.5 py-0.5 rounded-md text-slate-300 bg-white/5"
                    >
                      {item.label}
                    </span>
                  ) : (
                    <span
                      key={`${exp.title}-mobile-month-${monthIndex}`}
                      className={`shrink-0 text-[10px] leading-none px-1.5 py-0.5 rounded-md ${
                        item.position === "latest"
                          ? "text-emerald-100 bg-emerald-400/30"
                          : item.position === "oldest"
                          ? "text-slate-100 bg-slate-300/15"
                          : "text-slate-200 bg-white/5"
                      }`}
                    >
                      {item.label}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-[2.1rem_minmax(0,1fr)] md:grid-cols-[10.5rem_3.5rem_minmax(0,1fr)] items-stretch gap-0">
              {/* Month rail (left side) */}
              <div className="hidden md:flex relative pr-2 sm:pr-3 md:pr-5 items-center justify-end">
                <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-1.5 sm:px-2.5 py-2.5 shadow-[0_10px_35px_rgba(0,0,0,0.35)] flex flex-col items-end gap-1.5 overflow-hidden transition-all duration-300 group-hover:border-emerald-400/35 group-hover:bg-emerald-500/10">
                  <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent"></span>

                  <span
                    className={`mb-1 text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${
                      currentRole
                        ? "text-emerald-200 border-emerald-300/50 bg-emerald-400/20"
                        : "text-slate-200 border-slate-300/35 bg-slate-300/10"
                    }`}
                  >
                    {currentRole ? "Current" : "Completed"}
                  </span>

                  {displayMonths.map((item, monthIndex) =>
                    item.type === "dots" ? (
                      <span
                        key={`${exp.title}-month-${monthIndex}`}
                        className="text-[11px] sm:text-xs md:text-sm leading-none px-1.5 py-0.5 rounded-md text-slate-300 bg-white/5"
                      >
                        {item.label}
                      </span>
                    ) : (
                      <span
                        key={`${exp.title}-month-${monthIndex}`}
                        className={`text-[10px] sm:text-[11px] md:text-xs leading-none px-1.5 py-0.5 rounded-md transition-colors duration-300 ${
                          item.position === "latest"
                            ? "text-emerald-100 bg-emerald-400/30"
                            : item.position === "oldest"
                            ? "text-slate-100 bg-slate-300/15"
                            : "text-slate-200"
                        }`}
                      >
                        {item.label}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Timeline + connector */}
              <div className="relative flex items-stretch justify-center">
                <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] sm:w-1 rounded-full bg-gradient-to-b from-emerald-300/30 via-emerald-400/80 to-emerald-300/25 shadow-[0_0_22px_rgba(16,185,129,0.45)]"></span>

                {showYearCircle && (
                  <div className="absolute -top-3 md:-top-5 left-1/2 -translate-x-1/2 z-20">
                    <div className="w-8 h-8 md:w-14 md:h-14 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 text-white font-bold text-[9px] md:text-sm rounded-xl md:rounded-2xl flex items-center justify-center shadow-[0_8px_25px_rgba(16,185,129,0.55)] ring-1 ring-white/30">
                      {endYear}
                    </div>
                  </div>
                )}

                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-5 md:h-5 bg-emerald-400 rounded-full border border-white/80 md:border-2 shadow-[0_0_16px_rgba(16,185,129,0.7)] z-10"></span>
                <span className="absolute top-1/2 left-1/2 -translate-y-1/2 h-[2px] w-[calc(100%+8px)] md:w-[calc(100%+16px)] bg-gradient-to-r from-emerald-300/95 to-emerald-500/70 shadow-[0_0_12px_rgba(16,185,129,0.55)]"></span>
              </div>

              {/* Card */}
              <div className="pl-2 sm:pl-2.5 md:pl-4 transition-transform duration-300 md:group-hover:translate-x-[2px]">
                <ExperienceCard experience={exp} index={index} isLeft={false} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ExperienceTimeline;
