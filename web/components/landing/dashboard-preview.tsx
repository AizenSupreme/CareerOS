import { LogoMark } from "@/components/logo";
import { Icon, type IconName } from "@/components/landing/icons";
import { ProgressBar, ReadinessRing } from "@/components/landing/progress-bar";

const navItems: { label: string; icon: IconName; active?: boolean }[] = [
  { label: "Overview", icon: "grid", active: true },
  { label: "Careers", icon: "briefcase" },
  { label: "Skill gaps", icon: "scan" },
  { label: "Roadmap", icon: "route" },
  { label: "Progress", icon: "trendingUp" },
];

const recommendations = [
  { name: "Data Analyst", match: 87 },
  { name: "Business Analyst", match: 82 },
  { name: "Data Scientist", match: 76 },
];

const gaps = ["Power BI", "Statistics", "Advanced SQL", "Data Visualization"];

const fitLabels = ["High Skill Fit", "Market Demand", "Growth"];

export function DashboardPreview() {
  return (
    <figure className="relative min-w-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_30%_20%,rgba(20,184,166,0.17),transparent_62%)] blur-2xl"
      />

      <div className="relative rounded-[1.5rem] border border-line bg-surface/80 p-1.5 shadow-[0_50px_120px_-55px_rgba(0,0,0,0.95),0_0_70px_-40px_rgba(20,184,166,0.35)] backdrop-blur">
        <div
          role="img"
          aria-label="Illustrative CareerOS dashboard preview: a 87 percent match for Data Analyst, 62 percent career readiness, top recommendations, and four skill gaps."
          className="overflow-hidden rounded-[1.1rem] border border-line bg-[#0a0f17]"
        >
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#334155]" />
              <span className="h-2 w-2 rounded-full bg-[#334155]" />
              <span className="h-2 w-2 rounded-full bg-[#334155]" />
            </span>
            <span className="mx-auto flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-line bg-canvas px-2.5 py-1 text-[10px] text-ink-soft">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
              <span className="truncate">careeros.app/dashboard</span>
            </span>
            <span className="shrink-0 rounded-full border border-accent/25 bg-accent-soft px-2 py-0.5 text-[9px] font-medium text-accent">
              Example
            </span>
          </div>

          <div className="grid sm:grid-cols-[148px_minmax(0,1fr)]">
            {/* App sidebar */}
            <aside className="hidden flex-col border-r border-line bg-surface/45 p-3 sm:flex">
              <div className="flex items-center gap-2 px-1">
                <LogoMark className="h-5 w-5 text-accent" />
                <span className="text-[12px] font-semibold tracking-tight text-ink">
                  Career<span className="text-accent">OS</span>
                </span>
              </div>

              <ul className="mt-5 space-y-0.5">
                {navItems.map((item) => (
                  <li
                    key={item.label}
                    className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px] ${
                      item.active
                        ? "border border-accent/20 bg-accent-soft font-semibold text-accent"
                        : "border border-transparent text-ink-soft"
                    }`}
                  >
                    <Icon name={item.icon} className="h-3 w-3 shrink-0" />
                    {item.label}
                  </li>
                ))}
              </ul>

              <div className="mt-auto rounded-lg border border-line bg-canvas p-2">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-accent/20 bg-accent-soft text-[9px] font-semibold text-accent">
                    EX
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-medium text-ink">
                      Demo profile
                    </p>
                    <p className="truncate text-[9px] text-ink-soft">
                      Preview data
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* App content */}
            <div className="min-w-0 p-3.5 sm:p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Dashboard
                  </p>
                  <p className="mt-1 text-[15px] font-semibold tracking-tight text-ink">
                    Welcome back
                  </p>
                  <p className="mt-0.5 text-[10px] text-ink-soft">
                    Here is your career snapshot.
                  </p>
                </div>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink-soft">
                  <Icon name="bell" className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                {/* Career match */}
                <div className="rounded-xl border border-accent/25 bg-accent-soft p-3">
                  <div className="flex items-start justify-between gap-1">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.13em] text-accent">
                      Top match
                    </p>
                    <span className="rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-bold leading-none text-[#04201d]">
                      87%
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-ink">
                    Data Analyst
                  </p>
                  <ProgressBar
                    value={87}
                    className="mt-2 h-1.5"
                    tone="bg-accent"
                  />
                  <div className="mt-2 flex flex-wrap gap-1">
                    {fitLabels.map((label) => (
                      <span
                        key={label}
                        className="rounded border border-accent/20 bg-accent/10 px-1.5 py-0.5 text-[8px] font-medium text-accent"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Readiness */}
                <div className="rounded-xl border border-line bg-surface p-3">
                  <p className="text-[8.5px] font-semibold uppercase tracking-[0.13em] text-ink-soft">
                    Career readiness
                  </p>
                  <div className="mt-2 flex items-center gap-2.5">
                    <ReadinessRing
                      value={62}
                      size={48}
                      stroke={4}
                      textClassName="text-[10px]"
                    />
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-semibold leading-tight text-ink">
                        Building momentum
                      </p>
                      <p className="mt-1 text-[8.5px] leading-snug text-ink-soft">
                        4 of 7 roadmap steps complete.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="mt-2.5 rounded-xl border border-line bg-surface p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-semibold text-ink">
                    Top career recommendations
                  </p>
                  <span className="text-[8px] text-ink-soft">Example</span>
                </div>
                <ul className="mt-2 space-y-2">
                  {recommendations.map((item, index) => (
                    <li key={item.name}>
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span
                          className={
                            index === 0
                              ? "font-semibold text-ink"
                              : "text-ink-soft"
                          }
                        >
                          {item.name}
                        </span>
                        <span
                          className={
                            index === 0
                              ? "font-semibold text-accent"
                              : "text-ink-soft"
                          }
                        >
                          {item.match}%
                        </span>
                      </div>
                      <ProgressBar
                        value={item.match}
                        className="mt-1 h-1"
                        tone={index === 0 ? "bg-accent" : "bg-[#475569]"}
                        delay={250 + index * 90}
                      />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skill gaps */}
              <div className="mt-2.5 rounded-xl border border-line bg-surface p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-semibold text-ink">Skill gaps</p>
                  <span className="text-[8px] font-medium text-amber-300/90">
                    4 to develop
                  </span>
                </div>
                <ul className="mt-2 grid grid-cols-2 gap-1.5">
                  {gaps.map((gap) => (
                    <li
                      key={gap}
                      className="flex min-w-0 items-center justify-between gap-1 rounded-md border border-line bg-canvas px-2 py-1 text-[8.5px] text-ink-soft"
                    >
                      <span className="truncate">{gap}</span>
                      <span
                        className="h-1 w-1 shrink-0 rounded-full bg-amber-300/80"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] leading-relaxed text-ink-soft">
        <Icon name="info" className="h-3.5 w-3.5 shrink-0" />
        Illustrative product preview — example data, not live analysis.
      </figcaption>
    </figure>
  );
}
