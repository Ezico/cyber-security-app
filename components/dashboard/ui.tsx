"use client";

import type { ReactNode, ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { useBrand, tint, onColor } from "./brand";

const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(" ");

/* Playful pastel palette for icon blobs / tiles (brand-independent). */
export const TONES = {
  sky: { bg: "#E0F2FE", fg: "#0369A1" },
  mint: { bg: "#DCFCE7", fg: "#15803D" },
  lilac: { bg: "#EDE9FE", fg: "#6D28D9" },
  peach: { bg: "#FFEDD5", fg: "#C2410C" },
  rose: { bg: "#FFE4E6", fg: "#BE123C" },
  sun: { bg: "#FEF9C3", fg: "#A16207" },
} as const;
export type Tone = keyof typeof TONES;

/** Rounded white card with a soft shadow. `hover` adds a gentle lift. */
export function Card({
  children,
  className,
  hover,
  style,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={style}
      className={cx(
        "rounded-3xl bg-white border border-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)]",
        hover &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_16px_32px_-12px_rgba(15,23,42,0.18)]",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Icon sitting in a soft coloured blob. */
export function IconBlob({
  icon: Icon,
  tone = "sky",
  color,
  size = "md",
}: {
  icon: LucideIcon;
  tone?: Tone;
  color?: string; // overrides tone with a brand colour
  size?: "sm" | "md" | "lg";
}) {
  const t = TONES[tone];
  const dims = { sm: "h-9 w-9", md: "h-12 w-12", lg: "h-14 w-14" }[size];
  const icon = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-7 w-7" }[size];
  return (
    <div
      className={cx(
        dims,
        "shrink-0 rounded-2xl grid place-items-center rotate-[-4deg]"
      )}
      style={{
        background: color ? tint(color, 0.14) : t.bg,
        color: color ?? t.fg,
      }}
    >
      <Icon className={cx(icon, "rotate-[4deg]")} strokeWidth={2.2} />
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone,
  muted,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon: LucideIcon;
  tone: Tone;
  muted?: boolean;
}) {
  return (
    <Card hover className={cx("p-5", muted && "opacity-60")}>
      <div className="flex items-start justify-between gap-3">
        <IconBlob icon={icon} tone={tone} />
        {hint && (
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: TONES[tone].bg, color: TONES[tone].fg }}
          >
            {hint}
          </span>
        )}
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
      <p className="dash-display mt-1 text-3xl font-bold text-slate-900 tracking-tight">
        {value}
      </p>
    </Card>
  );
}

/** Buttons: primary uses the company brand colour. */
export function Button({
  variant = "primary",
  size = "md",
  className,
  style,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "soft" | "ghost" | "white";
  size?: "sm" | "md";
}) {
  const brand = useBrand();
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all duration-150 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-4";
  const sizes = { sm: "h-9 px-3.5 text-sm", md: "h-11 px-5 text-sm" }[size];
  const variants: Record<string, { cls: string; style?: React.CSSProperties }> =
    {
      primary: {
        cls: "shadow-sm hover:brightness-110 hover:-translate-y-px",
        style: {
          background: brand.primary,
          color: onColor(brand.primary),
          // @ts-expect-error CSS custom property for the focus ring colour
          "--tw-ring-color": tint(brand.primary, 0.25),
        },
      },
      soft: {
        cls: "hover:brightness-95",
        style: { background: tint(brand.primary, 0.1), color: brand.primary },
      },
      ghost: { cls: "text-slate-600 hover:bg-slate-100" },
      white: {
        cls: "bg-white/90 text-slate-900 hover:bg-white shadow-sm backdrop-blur",
      },
    };
  const v = variants[variant];
  return (
    <button
      className={cx(base, sizes, v.cls, className)}
      style={{ ...v.style, ...style }}
      {...props}
    >
      {children}
    </button>
  );
}

export function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-4">
      <div>
        <h3 className="dash-display text-lg font-bold text-slate-900">
          {title}
        </h3>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/** Friendly empty state with a big emoji. */
export function EmptyState({
  emoji,
  title,
  body,
  action,
}: {
  emoji: string;
  title: string;
  body?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="text-center py-10 px-4">
      <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-slate-50 grid place-items-center text-4xl animate-[dash-float_4s_ease-in-out_infinite]">
        {emoji}
      </div>
      <p className="dash-display font-bold text-slate-800">{title}</p>
      {body && (
        <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">{body}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** Small rounded label. */
export function Pill({
  children,
  tone = "sky",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  const t = TONES[tone];
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
      style={{ background: t.bg, color: t.fg }}
    >
      {children}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cx("animate-pulse rounded-2xl bg-slate-200/70", className)} />
  );
}
