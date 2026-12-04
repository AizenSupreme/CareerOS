import { CapabilityStrip } from "@/components/landing/capability-strip";
import { CareerRecommendations } from "@/components/landing/career-recommendations";
import { FinalCTA } from "@/components/landing/final-cta";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ProblemSolution } from "@/components/landing/problem-solution";
import { ProgressSection } from "@/components/landing/progress-section";
import { RoadmapPreview } from "@/components/landing/roadmap-preview";
import { SkillGapPreview } from "@/components/landing/skill-gap-preview";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <div className="landing min-h-screen bg-canvas text-ink">
      <noscript>
        <style>{`
          .reveal { opacity: 1 !important; transform: none !important; }
          .bar-fill, .chart-bar { transform: none !important; }
          .ring-progress { stroke-dashoffset: var(--ring-value) !important; }
        `}</style>
      </noscript>

      <SiteHeader />

      <main id="main" className="overflow-x-clip">
        <Hero />
        <CapabilityStrip />
        <HowItWorks />
        <ProblemSolution />
        <CareerRecommendations />
        <SkillGapPreview />
        <RoadmapPreview />
        <ProgressSection />
        <FinalCTA />
      </main>

      <SiteFooter />
    </div>
  );
}
