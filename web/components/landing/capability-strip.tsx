import { Container } from "@/components/landing/container";
import { Icon, type IconName } from "@/components/landing/icons";

const capabilities: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: "Career Matching",
    description: "Career options ranked against your profile.",
    icon: "target",
  },
  {
    title: "Skill Gap Analysis",
    description: "See what is missing — and what is not assessed.",
    icon: "scan",
  },
  {
    title: "Personalized Roadmap",
    description: "Learn in an order that respects prerequisites.",
    icon: "route",
  },
  {
    title: "Progress Tracking",
    description: "Measure readiness as your skills grow.",
    icon: "trendingUp",
  },
];

export function CapabilityStrip() {
  return (
    <section
      aria-label="Product capabilities"
      className="border-y border-line/80 bg-surface/35"
    >
      <Container>
        <ul className="grid grid-cols-1 gap-y-5 py-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7 sm:py-9 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0">
          {capabilities.map((capability, index) => (
            <li
              key={capability.title}
              className={`flex min-w-0 items-start gap-3 ${
                index > 0 ? "lg:border-l lg:border-line lg:pl-6" : ""
              }`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent-soft text-accent">
                <Icon name={capability.icon} className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[13px] font-semibold tracking-tight text-ink">
                  {capability.title}
                </h3>
                <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
                  {capability.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
