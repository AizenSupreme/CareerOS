import type { CSSProperties } from "react";

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, value));
}

export function barStyle(percent: number): CSSProperties {
  return {
    "--bar-w": `${clampPercent(percent)}%`,
    width: `${clampPercent(percent)}%`,
  } as CSSProperties;
}

export function ProgressBar({
  value,
  tone = "bg-accent",
  className = "h-1.5",
  label,
  delay = 150,
}: {
  value: number;
  tone?: string;
  className?: string;
  label?: string;
  delay?: number;
}) {
  const width = clampPercent(value);

  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-white/[0.07] ${className}`}
      role={label ? "progressbar" : undefined}
      aria-label={label}
      aria-valuemin={label ? 0 : undefined}
      aria-valuemax={label ? 100 : undefined}
      aria-valuenow={label ? width : undefined}
      aria-hidden={label ? undefined : true}
    >
      <div
        className={`bar-fill h-full rounded-full ${tone}`}
        style={
          {
            ...barStyle(width),
            "--bar-delay": `${delay}ms`,
          } as CSSProperties
        }
      />
    </div>
  );
}

export function ReadinessRing({
  value,
  size = 64,
  stroke = 5,
  className = "",
  textClassName = "text-sm",
}: {
  value: number;
  size?: number;
  stroke?: number;
  className?: string;
  textClassName?: string;
}) {
  const percent = clampPercent(value);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent / 100);

  return (
    <div
      className={`relative grid shrink-0 place-items-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-line"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="ring-progress text-accent"
          style={
            {
              "--ring-full": circumference,
              "--ring-value": offset,
            } as CSSProperties
          }
        />
      </svg>
      <span
        className={`absolute font-semibold tracking-tight text-ink ${textClassName}`}
        aria-hidden="true"
      >
        {percent}%
      </span>
      <span className="sr-only">{percent} percent</span>
    </div>
  );
}
