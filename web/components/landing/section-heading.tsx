import type { ReactNode } from "react";

export function Eyebrow({
  children,
  centered = false,
}: {
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent ${
        centered ? "justify-center" : ""
      }`}
    >
      <span className="h-px w-6 bg-accent/60" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={`flex max-w-2xl flex-col gap-4 ${
        centered ? "mx-auto items-center text-center" : ""
      } ${className}`}
    >
      {eyebrow ? <Eyebrow centered={centered}>{eyebrow}</Eyebrow> : null}
      <h2 className="text-balance text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base sm:leading-7">
          {description}
        </p>
      ) : null}
    </div>
  );
}
