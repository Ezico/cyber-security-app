"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Building2,
  Users,
  ClipboardCheck,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowRight,
} from "lucide-react";
import { useBrand, tint } from "@/components/dashboard/brand";
import {
  Card,
  SectionTitle,
  IconBlob,
  EmptyState,
  Skeleton,
  type Tone,
} from "@/components/dashboard/ui";

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};

const compact = (n: number) =>
  n >= 1_000_000
    ? (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M"
    : n >= 1000
    ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k"
    : String(n ?? 0);

const money = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    (cents || 0) / 100
  );

function Growth({ value }: { value: number }) {
  const up = (value ?? 0) >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold"
      style={up ? { background: "#DCFCE7", color: "#15803D" } : { background: "#FFE4E6", color: "#BE123C" }}
    >
      <Icon className="h-3 w-3" />
      {Math.abs(Math.round(value || 0))}%
    </span>
  );
}

function Kpi({
  label,
  value,
  growth,
  icon,
  tone,
}: {
  label: string;
  value: string;
  growth?: number;
  icon: any;
  tone: Tone;
}) {
  return (
    <Card hover className="p-5">
      <div className="flex items-start justify-between">
        <IconBlob icon={icon} tone={tone} />
        {growth !== undefined && <Growth value={growth} />}
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
      <p className="dash-display mt-1 text-3xl font-bold text-slate-900 tracking-tight">{value}</p>
      {growth !== undefined && <p className="mt-1 text-xs text-slate-400">vs last month</p>}
    </Card>
  );
}

/** Tooltip in text inks; the coloured dot carries identity. */
function ChartTooltip({ active, payload, label, unit, color }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl bg-white px-3 py-2 shadow-lg ring-1 ring-slate-100">
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-slate-900">
        <span className="h-2 w-2 rounded-full" style={{ background: color }} />
        {payload[0].value} {unit}
      </p>
    </div>
  );
}

function TrendChart({
  data,
  dataKey,
  unit,
  color,
  height = 260,
  id,
}: {
  data: any[];
  dataKey: string;
  unit: string;
  color: string;
  height?: number;
  id: string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.25} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#EEF0F4" />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          interval="preserveStartEnd"
          minTickGap={16}
        />
        <YAxis
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          width={40}
        />
        <Tooltip
          cursor={{ stroke: "#CBD5E1", strokeWidth: 1 }}
          content={<ChartTooltip unit={unit} color={color} />}
        />
        <Area
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          fill={`url(#${id})`}
          dot={false}
          activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff", fill: color }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default function AdminDashboard() {
  const brand = useBrand();
  const [data, setData] = useState<any>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/dashboard");
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json?.kpis) setLoadError(json?.error || `Request failed (${res.status})`);
        else setData(json);
      } catch {
        setLoadError("Network error");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <Skeleton className="h-40 rounded-[2rem]" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-40 rounded-3xl" />
          ))}
        </div>
        <Skeleton className="h-80 rounded-3xl" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-6xl mx-auto">
        <Card className="p-6">
          <EmptyState emoji="📡" title="Couldn't load the dashboard" body={loadError || undefined} />
        </Card>
      </div>
    );
  }

  const { kpis, charts } = data;
  const top: { id: string; name: string; count: number; slug: string }[] = charts?.usersByCompany || [];
  const topMax = Math.max(1, ...top.map((t) => t.count));
  const medals = ["🥇", "🥈", "🥉"];
  const color = brand.primary;

  return (
    <div className="max-w-6xl mx-auto space-y-6 dash-enter">
      {/* Hero */}
      <section
        className="relative overflow-hidden rounded-[2rem] p-6 sm:p-8 text-white shadow-[0_20px_40px_-20px_rgba(13,30,86,0.6)]"
        style={{ background: `linear-gradient(135deg, ${brand.primary} 0%, #1E3A8A 60%, ${brand.secondary} 130%)` }}
      >
        <div aria-hidden className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/15" />
        <div aria-hidden className="absolute right-28 -bottom-24 h-44 w-44 rotate-12 rounded-[2.5rem] bg-white/10" />
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-white/80">{greeting()}, captain 🛰️</p>
            <h1 className="dash-display mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Mission control
            </h1>
            <p className="mt-2 max-w-lg text-white/85">
              {kpis.totalCompanies} {kpis.totalCompanies === 1 ? "company is" : "companies are"} helping{" "}
              {compact(kpis.completedAssessments)} people find their cyber career.
            </p>
          </div>
          <div className="rounded-3xl bg-white/15 backdrop-blur px-5 py-4 min-w-[14rem]">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/75">Revenue this month</p>
            <p className="dash-display mt-1 text-3xl font-extrabold">{money(kpis.totalSales)}</p>
            <p className="mt-1 text-xs text-white/80">
              {kpis.salesGrowth >= 0 ? "▲" : "▼"} {Math.abs(kpis.salesGrowth || 0)}% vs last month
            </p>
          </div>
        </div>
      </section>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Kpi label="Companies" value={compact(kpis.totalCompanies)} growth={kpis.companiesGrowth} icon={Building2} tone="lilac" />
        <Kpi label="Admin users" value={compact(kpis.totalUsers)} growth={kpis.usersGrowth} icon={Users} tone="sky" />
        <Kpi label="Assessments done" value={compact(kpis.completedAssessments)} growth={kpis.assessmentsGrowth} icon={ClipboardCheck} tone="mint" />
        <Kpi label="Monthly revenue" value={money(kpis.totalSales)} growth={kpis.salesGrowth} icon={Wallet} tone="peach" />
      </div>

      {/* Assessments over time */}
      <Card className="p-6">
        <SectionTitle title="Assessments completed" subtitle="Last 12 months" />
        <TrendChart data={charts?.assessmentsOverTime || []} dataKey="count" unit="assessments" color={color} id="g-assess" height={300} />
      </Card>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* New companies */}
        <Card className="p-6 lg:col-span-3">
          <SectionTitle title="New companies" subtitle="Sign-ups per month, last 12 months" />
          <TrendChart data={charts?.companiesGrowth || []} dataKey="total" unit="new companies" color={color} id="g-comp" />
        </Card>

        {/* Leaderboard */}
        <Card className="p-6 lg:col-span-2">
          <SectionTitle
            title="Top companies"
            subtitle="By assessments taken"
            action={
              <Link
                href="/admin/companies"
                className="text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
                style={{ color }}
              >
                All <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          {top.length === 0 ? (
            <EmptyState emoji="🏁" title="No assessments yet" body="The leaderboard fills up as companies' students take the assessment." />
          ) : (
            <ol className="space-y-3">
              {top.map((t, i) => (
                <li key={t.slug} className="group">
                  <Link href={`/admin/companies/${t.id}/edit`} className="block rounded-2xl p-2 -m-2 hover:bg-slate-50">
                    <div className="flex items-center gap-3">
                      <span className="w-7 text-center text-lg">{medals[i] ?? <span className="text-sm font-bold text-slate-400">{i + 1}</span>}</span>
                      <span className="flex-1 truncate text-sm font-semibold text-slate-800">{t.name}</span>
                      <span className="text-sm font-bold text-slate-900 tabular-nums">{t.count}</span>
                    </div>
                    <div className="ml-10 mt-1.5 h-2 rounded-full bg-slate-100" title={`${t.count} assessments`}>
                      <div
                        className="h-2 rounded-full transition-all group-hover:brightness-110"
                        style={{ width: `${(t.count / topMax) * 100}%`, background: tint(color, 0.85) }}
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>
    </div>
  );
}
