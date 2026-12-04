import { Container } from "@/components/landing/container";
import { Icon, type IconName } from "@/components/landing/icons";
import { ProgressBar } from "@/components/landing/progress-bar";
import { Reveal } from "@/components/landing/reveal";
import { SectionHeading } from "@/components/landing/section-heading";
import type { CSSProperties } from "react";

const stats: {
  label: string;
  value: string;
  detail: string;
  value2: string;
  icon: IconName;
  progress: number;
}[] = [
  {
    label: "Career Readiness",
    value: "62%",
    detail: "Across 13 tracked skills",
    value2: "62%",
    icon: "award",
    progress: 62,
  },
  {
    label: "Skills Developed",
    value: "8 / 13",
    detail: "3 in progress · 2 need attention",
    value2: "8/13",
    icon: "layers",
    progress: 61.5,
  },
  {
    label: "Roadmap Progress",
    value: "4 / 7",
    detail: "Next: Power BI fundamentals",
    value2: "4/7",
    icon: "route",
    progress: 57,
  },
  {
    label: "Learning Hours",
    value: "42h",
    detail: "Across the last 8 weeks",
    value2: "42h",
    icon: "clock",
    progress: 70,
  },
];

const weeks = [
  { label: "W1", hours: 3 },
  { label: "W2", hours: 5 },
  { label: "W3", hours: 4 },
  { label: "W4", hours: 7 },
  { label: "W5", hours: 5 },
  { label: "W6", hours: 8 },
  { label: "W7", hours: 6 },
  { label: "W8", hours: 4 },
];

const statusBreakdown = [
  { label: "Completed", count: 8, className: "bg-accent" },
  { label: "In Progress", count: 3, className: "bg-slate-400" },
  { label: "Needs Attention", count: 2, className: "bg-amber-300" },
];

export function ProgressSection() {
  const maxHours = Math.max(...weeks.map((week) => week.hours));
  const totalHours = weeks.reduce((sum, week) => sum + week.hours, 0);

  return (
    <section
      id="progress"
      className="border-y border-line/80 bg-surface/30 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Progress tracking"
              title="Track your journey to career readiness."
              description="See what you have completed, what is in motion and where to focus next — without losing sight of the goal."
            />
            <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line bg-surface px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ink-soft md:self-auto">
              <Icon name="info" className="h-3.5 w-3.5" />
              Illustrative data
            </span>
          </div>
        </Reveal>

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 70}>
              <article className="group h-full rounded-2xl border border-line bg-canvas p-5 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/20 bg-accent-soft text-accent">
                    <Icon name={stat.icon} className="h-4 w-4" />
                  </span>
                  <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-ink-soft/70">
                    Example
                  </span>
                </div>
                <p className="mt-5 text-[11px] font-medium text-ink-soft">
                  {stat.label}
                </p>
                <p className="mt-1 text-[1.65rem] font-semibold leading-none tracking-tight text-ink">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10.5px] leading-relaxed text-ink-soft">
                  {stat.detail}
                </p>
                <ProgressBar
                  value={stat.progress}
                  className="mt-4 h-1"
                  tone={index === 0 ? "bg-accent" : "bg-[#475569]"}
                  label={`${stat.label}: ${stat.value2}`}
                  delay={200 + index * 80}
                />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-4 grid gap-4 rounded-2xl border border-line bg-canvas p-5 sm:p-6 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="min-w-0 rounded-xl border border-line bg-surface/55 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold tracking-tight text-ink">
                    Learning activity
                  </h3>
                  <p className="mt-1 text-[11px] text-ink-soft">
                    Hours per week · last 8 weeks
                  </p>
                </div>
                <span className="rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1 text-[10px] font-medium text-accent">
                  {totalHours}h total
                </span>
              </div>

              <div
                role="img"
                aria-label="Example weekly learning activity over eight weeks: 3, 5, 4, 7, 5, 8, 6 and 4 hours, for 42 hours in total."
                className="mt-6 flex h-40 items-end gap-2 sm:gap-3"
              >
                {weeks.map((week, index) => (
                  <div
                    key={week.label}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex w-full flex-1 items-end rounded-md bg-white/[0.025]">
                      <div
                        className="chart-bar w-full rounded-md bg-gradient-to-t from-accent/35 via-accent/70 to-accent"
                        style={{
                          height: `${Math.round(
                            (week.hours / maxHours) * 100,
                          )}%`,
                          "--bar-delay": `${index * 55}ms`,
                        } as CSSProperties}
                      />
                    </div>
                    <span className="text-[9px] text-ink-soft">
                      {week.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 border-t border-line pt-3 text-[10.5px] leading-relaxed text-ink-soft">
                A steadier weekly rhythm matters more than one long session.
              </p>
            </div>

            <div className="min-w-0 rounded-xl border border-line bg-surface/55 p-5">
              <h3 className="text-sm font-semibold tracking-tight text-ink">
                Skill status
              </h3>
              <p className="mt-1 text-[11px] text-ink-soft">13 skills tracked</p>

              <div className="mt-5 flex h-2 overflow-hidden rounded-full bg-white/[0.05]">
                {statusBreakdown.map((status) => (
                  <div
                    key={status.label}
                    className={`h-full ${status.className}`}
                    style={{ width: `${(status.count / 13) * 100}%` }}
                  />
                ))}
              </div>

              <ul className="mt-5 space-y-3">
                {statusBreakdown.map((status) => (
                  <li
                    key={status.label}
                    className="flex items-center justify-between gap-3 text-[11.5px]"
                  >
                    <span className="flex items-center gap-2 text-ink-soft">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${status.className}`}
                      />
                      {status.label}
                    </span>
                    <span className="font-medium text-ink">{status.count}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-lg border border-amber-400/15 bg-amber-400/[0.06] px-3.5 py-3 text-[10.5px] leading-relaxed text-ink-soft">
                <span className="font-medium text-ink">Most urgent:</span>{" "}
                Statistics — 2 of the 4 required levels.
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-5 text-center text-[11px] leading-relaxed text-ink-soft">
          Example dashboard values are shown for illustration. They are not
          calculated from a saved profile.
        </p>
      </Container>
    </section>
  );
}
