"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  GraduationCap,
  ClipboardCheck,
  CalendarDays,
  Mail,
  Pencil,
  ExternalLink,
} from "lucide-react";
import { useBrand, tint, onColor, initials } from "@/components/dashboard/brand";
import { PLATFORM_BRAND } from "@/components/dashboard/AdminShell";
import { Card, Button, EmptyState, Pill, Skeleton, type Tone } from "@/components/dashboard/ui";

interface Company {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
  primary: string;
  secondary: string;
  status: string;
  created_at: string;
  next_bill: string | null;
  plan: string | null;
  admin: string | null;
  students: number;
  assessments: number;
}

const STATUS: Record<string, { label: string; tone: Tone }> = {
  active: { label: "Active", tone: "mint" },
  trialing: { label: "Trial", tone: "sky" },
  past_due: { label: "Payment due", tone: "sun" },
  unpaid: { label: "Unpaid", tone: "rose" },
  incomplete: { label: "Incomplete", tone: "sun" },
  canceled: { label: "Cancelled", tone: "rose" },
  no_plan: { label: "No plan", tone: "lilac" },
  closed: { label: "Closed", tone: "peach" },
};

const FILTERS = [
  { id: "all", label: "All", match: () => true },
  { id: "active", label: "Active", match: (s: string) => s === "active" || s === "trialing" },
  { id: "no_plan", label: "No plan", match: (s: string) => s === "no_plan" || s === "canceled" || s === "incomplete" },
  { id: "issues", label: "Payment issue", match: (s: string) => s === "past_due" || s === "unpaid" },
  { id: "closed", label: "Closed", match: (s: string) => s === "closed" },
];

const PAGE = 12;

export default function CompaniesPage() {
  const brand = useBrand();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/companies");
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load companies");
        setCompanies(data.companies || []);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const f = FILTERS.find((x) => x.id === filter)!;
    return companies.filter(
      (c) =>
        f.match(c.status) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q) ||
          (c.admin || "").toLowerCase().includes(q))
    );
  }, [companies, search, filter]);

  useEffect(() => setPage(1), [search, filter]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const shown = filtered.slice((page - 1) * PAGE, page * PAGE);
  const counts = Object.fromEntries(
    FILTERS.map((f) => [f.id, companies.filter((c) => f.match(c.status)).length])
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 dash-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="dash-display text-3xl font-extrabold text-slate-900 tracking-tight">
            Companies 🏢
          </h1>
          <p className="text-slate-500 mt-1">
            {companies.length} {companies.length === 1 ? "company" : "companies"} on the platform.
          </p>
        </div>
      </div>

      <Card className="p-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, link or admin email…"
              className="h-11 w-full rounded-2xl bg-slate-50 border border-transparent pl-11 pr-10 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 transition"
              style={{ ["--tw-ring-color" as any]: tint(brand.primary, 0.2) }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex gap-1 overflow-x-auto rounded-2xl bg-slate-100 p-1">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-all ${
                    active ? "shadow-sm" : "text-slate-500 hover:text-slate-800"
                  }`}
                  style={active ? { background: brand.primary, color: onColor(brand.primary) } : undefined}
                >
                  {f.label}
                  <span
                    className={`rounded-full px-1.5 text-[11px] ${active ? "bg-white/25" : "bg-white text-slate-500"}`}
                  >
                    {counts[f.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-72 rounded-3xl" />
          ))}
        </div>
      ) : error ? (
        <Card className="p-6">
          <EmptyState emoji="📡" title="Couldn't load companies" body={error} />
        </Card>
      ) : shown.length === 0 ? (
        <Card className="p-6">
          {companies.length === 0 ? (
            <EmptyState emoji="🌱" title="No companies yet" body="Companies appear here as soon as they sign up." />
          ) : (
            <EmptyState
              emoji="🔍"
              title="No matches"
              body="No company fits that search or filter."
              action={
                <Button
                  variant="soft"
                  onClick={() => {
                    setSearch("");
                    setFilter("all");
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          )}
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {shown.map((c) => (
            <CompanyCard key={c.id} c={c} />
          ))}
        </div>
      )}

      {!loading && filtered.length > PAGE && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>
            Showing {(page - 1) * PAGE + 1}–{Math.min(page * PAGE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
              Previous
            </Button>
            <Button variant="soft" size="sm" disabled={page === pages} onClick={() => setPage((p) => p + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function CompanyCard({ c }: { c: Company }) {
  const s = STATUS[c.status] ?? { label: c.status, tone: "sky" as Tone };
  const fg = onColor(c.primary);
  const joined = new Date(c.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card hover className="overflow-hidden flex flex-col">
      {/* Brand banner */}
      <div
        className="relative h-20"
        style={{ background: `linear-gradient(135deg, ${c.primary}, ${c.secondary})` }}
      >
        <div aria-hidden className="absolute -right-6 -top-8 h-24 w-24 rounded-full" style={{ background: tint(fg, 0.15) }} />
        <div className="absolute right-3 top-3">
          <Pill tone={s.tone}>{s.label}</Pill>
        </div>
      </div>

      <div className="px-5 pb-5 -mt-8 flex-1 flex flex-col">
        <div className="relative z-10 h-16 w-16 overflow-hidden rounded-2xl bg-white ring-4 ring-white shadow-sm grid place-items-center">
          {c.logo_url ? (
            <img src={c.logo_url} alt="" className="h-full w-full object-cover" />
          ) : (
            <span
              className="h-full w-full grid place-items-center dash-display text-xl font-bold"
              style={{ background: c.primary, color: fg }}
            >
              {initials(c.name)}
            </span>
          )}
        </div>

        <p className="dash-display mt-3 text-lg font-bold text-slate-900 truncate">{c.name}</p>
        <p className="text-xs text-slate-400 truncate">/c/{c.slug}</p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-2xl bg-slate-50 px-3 py-2">
            <p className="flex items-center gap-1 text-xs text-slate-500">
              <GraduationCap className="h-3.5 w-3.5" /> Students
            </p>
            <p className="dash-display text-xl font-bold text-slate-900">{c.students}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-3 py-2">
            <p className="flex items-center gap-1 text-xs text-slate-500">
              <ClipboardCheck className="h-3.5 w-3.5" /> Assessments
            </p>
            <p className="dash-display text-xl font-bold text-slate-900">{c.assessments}</p>
          </div>
        </div>

        <div className="mt-4 space-y-1.5 text-sm text-slate-500">
          <p className="flex items-center gap-2 truncate">
            <Mail className="h-4 w-4 text-slate-400 shrink-0" />
            <span className="truncate">{c.admin || "No admin email"}</span>
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-slate-400 shrink-0" /> Joined {joined}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
          <Link
            href={`/admin/companies/${c.id}/edit`}
            className="flex-1 inline-flex h-9 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition hover:brightness-95"
            style={{ background: tint(PLATFORM_BRAND.primary, 0.08), color: PLATFORM_BRAND.primary }}
          >
            <Pencil className="h-4 w-4" /> Manage
          </Link>
          <a
            href={`/c/${c.slug}/assessment`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            aria-label="Open portal"
            title="Open student portal"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </Card>
  );
}
