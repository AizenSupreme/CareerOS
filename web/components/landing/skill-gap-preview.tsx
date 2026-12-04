import { Container } from "@/components/landing/container";
import { Icon } from "@/components/landing/icons";
import { ProgressBar } from "@/components/landing/progress-bar";
import { Reveal } from "@/components/landing/reveal";
import { SectionHeading } from "@/components/landing/section-heading";

const skills = [
  { name: "Python", category: "Programming", current: 4, required: 4 },
  { name: "SQL", category: "Data querying", current: 3, required: 5 },
  { name: "Power BI", category: "Business intelligence", current: 2, required: 4 },
  { name: "Statistics", category: "Quantitative", current: 2, required: 4 },
  {
    name: "Data Visualization",
    category: "Communication",
    current: 2,
    required: 4,
  },
];

function gapLabel(current: number, required: number) {
  const gap = required - current;
  return gap > 0 ? `Gap +${gap}` : "On track";
}

export function SkillGapPreview() {
  return (
    <section
      id="skill-gap"
      className="border-y border-line/80 bg-surface/30 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.38fr_0.62fr] lg:items-start lg:gap-12">
          <div className="min-w-0">
            <Reveal>
              <SectionHeading
                eyebrow="Skill gap analysis"
                title="Know exactly what you need to improve."
                description="CareerOS compares your current proficiency with the skills required for your target career, helping you focus on the areas that matter most."
              />
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-9 overflow-hidden rounded-2xl border border-line bg-canvas">
                <div className="hidden grid-cols-[1.15fr_1fr_1fr_auto] items-center gap-5 border-b border-line bg-surface/60 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft sm:grid">
                  <span>Skill</span>
                  <span>Current level</span>
                  <span>Required level</span>
                  <span className="text-right">Gap</span>
                </div>

                {skills.map((skill) => {
                  const label = gapLabel(skill.current, skill.required);
                  const onTrack = skill.required <= skill.current;

                  return (
                    <div
                      key={skill.name}
                      className="border-b border-line px-4 py-4 last:border-b-0 sm:px-5"
                    >
                      <div className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-[1.15fr_1fr_1fr_auto] sm:items-center">
                        <div className="col-span-2 flex min-w-0 items-center justify-between gap-3 sm:col-span-1 sm:block">
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-medium text-ink">
                              {skill.name}
                            </p>
                            <p className="mt-0.5 text-[10px] text-ink-soft">
                              {skill.category}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-medium sm:hidden ${
                              onTrack
                                ? "border-accent/25 bg-accent-soft text-accent"
                                : "border-amber-400/20 bg-amber-400/10 text-amber-300"
                            }`}
                          >
                            {label}
                          </span>
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-ink-soft sm:hidden">
                              Current
                            </span>
                            <span className="font-medium text-ink">
                              {skill.current} / 5
                            </span>
                          </div>
                          <ProgressBar
                            value={skill.current * 20}
                            className="mt-1.5 h-1.5"
                            tone="bg-accent"
                            label={`${skill.name} current proficiency: ${skill.current} of 5`}
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-ink-soft sm:hidden">
                              Required
                            </span>
                            <span className="font-medium text-ink-soft">
                              {skill.required} / 5
                            </span>
                          </div>
                          <ProgressBar
                            value={skill.required * 20}
                            className="mt-1.5 h-1.5"
                            tone="bg-[#475569]"
                            label={`${skill.name} required level: ${skill.required} of 5`}
                            delay={250}
                          />
                        </div>

                        <div className="hidden justify-end sm:flex">
                          <span
                            className={`rounded-full border px-2.5 py-1 text-[10px] font-medium whitespace-nowrap ${
                              onTrack
                                ? "border-accent/25 bg-accent-soft text-accent"
                                : "border-amber-400/20 bg-amber-400/10 text-amber-300"
                            }`}
                          >
                            {label}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-ink-soft">
              <Icon name="info" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Example profile and target career (Data Analyst). Levels are
              illustrative, not live assessment results.
            </p>
          </div>

          <Reveal delay={180} className="min-w-0 lg:sticky lg:top-24">
            <aside className="rounded-2xl border border-line bg-canvas p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                Target career
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                Data Analyst
              </h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">
                Four of five tracked skills sit below the required level.
              </p>

              <dl className="mt-5 space-y-3 border-t border-line pt-4">
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[11px] text-ink-soft">
                    <span className="h-1.5 w-5 rounded-full bg-accent" />
                    Current level
                  </dt>
                  <dd className="text-[10px] text-ink-soft">You</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[11px] text-ink-soft">
                    <span className="h-1.5 w-5 rounded-full bg-[#475569]" />
                    Required level
                  </dt>
                  <dd className="text-[10px] text-ink-soft">Target</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[11px] text-ink-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                    Gap to close
                  </dt>
                  <dd className="text-[10px] text-amber-300">Focus</dd>
                </div>
              </dl>

              <div className="mt-5 rounded-xl border border-dashed border-line-strong bg-surface/45 p-3.5">
                <div className="flex items-center gap-2">
                  <Icon name="info" className="h-3.5 w-3.5 text-ink-soft" />
                  <p className="text-[11.5px] font-semibold text-ink">
                    Not assessed is not zero.
                  </p>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-ink-soft">
                  A skill you have not rated stays &ldquo;Not assessed&rdquo;
                  until you add it, so the gap is never overstated.
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 text-[10px] text-ink-soft">
                  <span className="h-1.5 w-1.5 rounded-full border border-ink-soft/60" />
                  Not assessed
                </span>
              </div>

              <p className="mt-4 rounded-xl border border-accent/20 bg-accent-soft px-3.5 py-3 text-[11px] leading-relaxed text-accent">
                Focus first on Statistics — the largest relative gap for this
                example target.
              </p>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
