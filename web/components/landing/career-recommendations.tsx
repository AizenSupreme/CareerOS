"use client";

import { useState } from "react";
import { Container } from "@/components/landing/container";
import { Icon } from "@/components/landing/icons";
import { ProgressBar } from "@/components/landing/progress-bar";
import { Reveal } from "@/components/landing/reveal";
import { SectionHeading } from "@/components/landing/section-heading";

type Career = {
  name: string;
  level: string;
  match: number;
  summary: string;
  factors: string[];
  skills: string[];
};

const careers: Career[] = [
  {
    name: "Data Analyst",
    level: "Example match",
    match: 87,
    summary:
      "Turn raw data into decisions using SQL, spreadsheets and clear dashboards.",
    factors: [
      "Strong analytical skills",
      "Good Python foundation",
      "Interest in data-driven work",
      "Relevant academic background",
    ],
    skills: ["Power BI", "Advanced SQL", "Statistics", "Data Visualization"],
  },
  {
    name: "Business Analyst",
    level: "Example match",
    match: 82,
    summary:
      "Connect business problems to data, processes and practical recommendations.",
    factors: [
      "Clear written communication",
      "Structured problem solving",
      "Interest in business operations",
      "Comfort working with stakeholders",
    ],
    skills: [
      "SQL",
      "Excel Modelling",
      "Stakeholder Communication",
      "Data Visualization",
    ],
  },
  {
    name: "Data Scientist",
    level: "Example match",
    match: 76,
    summary:
      "Use statistics and machine learning to find patterns and build predictive models.",
    factors: [
      "Strong quantitative curiosity",
      "Python foundation",
      "Interest in statistical modelling",
      "Comfort with ambiguous problems",
    ],
    skills: [
      "Machine Learning",
      "Applied Statistics",
      "Advanced Python",
      "Data Visualization",
    ],
  },
];

export function CareerRecommendations() {
  const [selected, setSelected] = useState(0);
  const career = careers[selected];

  return (
    <section
      id="careers"
      className="py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Career discovery"
              title="Discover careers that fit you."
              description="CareerOS analyzes your profile and compares it with career requirements to identify suitable career paths."
            />
            <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line bg-surface px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ink-soft md:self-auto">
              <Icon name="info" className="h-3.5 w-3.5" />
              Example preview
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-11 grid gap-5 lg:grid-cols-[0.88fr_1.12fr]">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                Top career matches
              </p>
              <div
                role="group"
                aria-label="Example career matches"
                className="space-y-3"
              >
                {careers.map((item, index) => {
                  const active = index === selected;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelected(index)}
                      className={`group w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                        active
                          ? "border-accent/45 bg-accent-soft shadow-[0_24px_60px_-40px_rgba(20,184,166,0.7)]"
                          : "border-line bg-surface/55 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${
                              active
                                ? "border-accent/30 bg-accent/10 text-accent"
                                : "border-line bg-canvas text-ink-soft"
                            }`}
                          >
                            <Icon name="briefcase" className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink">
                              {item.name}
                            </p>
                            <p className="truncate text-[11px] text-ink-soft">
                              {item.level}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <p
                            className={`text-lg font-semibold leading-none tracking-tight ${
                              active ? "text-accent" : "text-ink-soft"
                            }`}
                          >
                            {item.match}%
                          </p>
                          <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink-soft">
                            Match
                          </p>
                        </div>
                      </div>
                      <ProgressBar
                        value={item.match}
                        className="mt-3 h-1"
                        tone={active ? "bg-accent" : "bg-[#475569]"}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              aria-live="polite"
              className="rounded-2xl border border-line bg-surface p-6 sm:p-7"
            >
              <div key={career.name} className="animate-fade-in">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                      Selected career
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                      {career.name}
                    </h3>
                  </div>
                  <div className="shrink-0 rounded-xl border border-accent/25 bg-accent-soft px-3 py-2 text-right">
                    <p className="text-xl font-semibold leading-none tracking-tight text-accent">
                      {career.match}%
                    </p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-accent/80">
                      Match
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {career.summary}
                </p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      Why this career?
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {career.factors.map((factor) => (
                        <li
                          key={factor}
                          className="flex items-start gap-2 text-[13px] leading-snug text-ink"
                        >
                          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                            <Icon name="check" className="h-2.5 w-2.5" />
                          </span>
                          {factor}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      Skills to develop
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {career.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[11px] text-ink-soft"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-[11px] leading-relaxed text-ink-soft">
                      Each gap becomes an ordered step on your roadmap.
                    </p>
                  </div>
                </div>

                <p className="mt-6 flex items-start gap-2 border-t border-line pt-4 text-[11px] leading-relaxed text-ink-soft">
                  <Icon name="info" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Illustrative example values — not a live analysis of your
                  profile.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
