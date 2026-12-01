import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

/** Navy page banner used across the public pages. */
export default function PageHeader({
  title,
  subtitle,
  eyebrow,
  back,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  eyebrow?: ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="relative overflow-hidden bg-[#0D1E56]">
      <div aria-hidden className="absolute inset-0 bg-grid-navy" />
      <div
        aria-hidden
        className="absolute -right-32 -top-32 h-80 w-80 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #9FB8CF 0%, transparent 65%)" }}
      />
      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
        {back && (
          <Link
            href={back.href}
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> {back.label}
          </Link>
        )}
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9FB8CF]">{eyebrow}</p>
        )}
        <h1 className="font-display mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-white/70 sm:text-lg">{subtitle}</p>}
      </div>
    </header>
  );
}
