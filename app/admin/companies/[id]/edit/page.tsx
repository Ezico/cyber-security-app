"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  PauseCircle,
  PlayCircle,
  Trash2,
  GraduationCap,
  ClipboardCheck,
  CreditCard,
  Lock,
  ExternalLink,
  UserRound,
  Clock,
} from "lucide-react";
import { tint, onColor, initials } from "@/components/dashboard/brand";
import { PLATFORM_BRAND } from "@/components/dashboard/AdminShell";
import { Card, Button, SectionTitle, Pill, Skeleton, EmptyState, type Tone } from "@/components/dashboard/ui";

const STATUS: Record<string, { label: string; tone: Tone }> = {
  active: { label: "Active", tone: "mint" },
  trialing: { label: "Trial", tone: "sky" },
  past_due: { label: "Payment due", tone: "sun" },
  unpaid: { label: "Unpaid", tone: "rose" },
  incomplete: { label: "Incomplete", tone: "sun" },
  canceled: { label: "Cancelled", tone: "rose" },
};

const inputCls =
  "h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 focus:ring-[#0D1E56]/15";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

function ReadOnly({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-slate-50 px-4 py-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-slate-800 break-all">{value}</p>
    </div>
  );
}

const fmt = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";

export default function EditCompanyPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [company, setCompany] = useState<any>(null);
  const [form, setForm] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState<null | "suspend" | "reactivate" | "delete">(null);
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);
  const [confirm, setConfirm] = useState<null | "suspend" | "delete">(null);
  const [typed, setTyped] = useState("");

  const flash = (text: string, error = false) => {
    setToast({ text, error });
    setTimeout(() => setToast(null), 4000);
  };

  const load = async () => {
    try {
      const res = await fetch(`/api/admin/companies/${id}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCompany(data);
      setForm({
        trial_ends_at: data.trial_ends_at?.split("T")[0] || "",
        remaining_seats: data.remaining_seats ?? "",
        contact_email: data.contact_email || "",
        contact_phone: data.contact_phone || "",
        website_url: data.website_url || "",
        industry: data.industry || "",
      });
    } catch {
      setCompany(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) load();
  }, [id]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f: any) => ({ ...f, [k]: e.target.value }));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/companies/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Save failed");
      flash("Saved 🎉");
    } catch (err: any) {
      flash(err.message, true);
    } finally {
      setSaving(false);
    }
  };

  const act = async (action: "suspend" | "reactivate" | "delete") => {
    setBusy(action);
    try {
      const res = await fetch(`/api/admin/companies/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || `Couldn't ${action}`);
      setConfirm(null);
      setTyped("");
      if (action === "delete") {
        router.push("/admin/companies");
        return;
      }
      flash(action === "suspend" ? "Company suspended. Portal is offline." : "Company reactivated 🎉");
      await load();
    } catch (err: any) {
      flash(err.message, true);
    } finally {
      setBusy(null);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-44 rounded-[2rem]" />
        <Skeleton className="h-96 rounded-3xl" />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="max-w-5xl mx-auto">
        <Card className="p-6">
          <EmptyState
            emoji="🕳️"
            title="Company not found"
            body="It may have been deleted."
            action={
              <Link href="/admin/companies">
                <Button variant="soft">Back to companies</Button>
              </Link>
            }
          />
        </Card>
      </div>
    );
  }

  // Page chrome uses the Cyber Career Paths brand, not the company's colours.
  const primary = PLATFORM_BRAND.primary;
  const secondary = PLATFORM_BRAND.secondary;
  const fg = onColor(primary);
  const closed = !!company.closed_at;
  const status = closed
    ? { label: "Closed", tone: "peach" as Tone }
    : STATUS[(company.subscription_status || "").toLowerCase()] ?? { label: "No plan", tone: "lilac" as Tone };

  return (
    <div className="max-w-5xl mx-auto space-y-6 dash-enter">
      <Link
        href="/admin/companies"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" /> All companies
      </Link>

      {/* Header */}
      <section
        className="relative overflow-hidden rounded-[2rem] p-6 sm:p-8 shadow-[0_20px_40px_-20px_rgba(15,23,42,0.35)]"
        style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})`, color: fg }}
      >
        <div aria-hidden className="absolute -right-10 -top-14 h-52 w-52 rounded-full" style={{ background: tint(fg, 0.15) }} />
        <div className="relative flex flex-col md:flex-row md:items-center gap-5">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-3xl bg-white ring-4 ring-white/40 grid place-items-center">
            {company.logo_url ? (
              <img src={company.logo_url} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="dash-display text-2xl font-bold text-slate-700">{initials(company.name)}</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="dash-display text-3xl font-extrabold tracking-tight truncate">{company.name}</h1>
              <Pill tone={status.tone}>{status.label}</Pill>
            </div>
            <p className="mt-1 text-sm opacity-80">/c/{company.slug} · joined {fmt(company.created_at)}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 font-semibold backdrop-blur">
                <GraduationCap className="h-4 w-4" /> {company.stats?.students ?? 0} students
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 font-semibold backdrop-blur">
                <ClipboardCheck className="h-4 w-4" /> {company.stats?.assessments ?? 0} assessments
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 font-semibold backdrop-blur">
                <Clock className="h-4 w-4" /> Last assessment {fmt(company.stats?.lastAssessmentAt)}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <a href={`/c/${company.slug}/assessment`} target="_blank" rel="noreferrer">
              <Button variant="white" size="sm">
                <ExternalLink className="h-4 w-4" /> Student portal
              </Button>
            </a>
          </div>
        </div>
      </section>

      {closed && (
        <div className="rounded-3xl bg-amber-50 border border-amber-100 px-5 py-4 text-sm text-amber-900">
          <p className="font-bold">Closed on {fmt(company.closed_at)}</p>
          {company.closed_reason && <p className="mt-0.5 text-amber-800/80">Reason: {company.closed_reason}</p>}
        </div>
      )}

      <form onSubmit={save} className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <Card className="p-6 space-y-5">
            <SectionTitle title="Details" subtitle="Editable by super admins" />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Contact email">
                <input type="email" value={form.contact_email} onChange={set("contact_email")} className={inputCls} />
              </Field>
              <Field label="Contact phone">
                <input type="tel" value={form.contact_phone} onChange={set("contact_phone")} className={inputCls} />
              </Field>
              <Field label="Website">
                <input type="url" value={form.website_url} onChange={set("website_url")} placeholder="https://" className={inputCls} />
              </Field>
              <Field label="Industry">
                <select value={form.industry} onChange={set("industry")} className={inputCls}>
                  <option value="">Not set</option>
                  {["Technology", "Finance", "Healthcare", "Education", "Government", "Other"].map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </Field>
              <Field label="Trial ends" hint="Manual trial, separate from Stripe trials.">
                <input type="date" value={form.trial_ends_at} onChange={set("trial_ends_at")} className={inputCls} />
              </Field>
              <Field label="Remaining seats">
                <input type="number" min={0} value={form.remaining_seats} onChange={set("remaining_seats")} className={inputCls} />
              </Field>
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={saving}>
                {saving ? (
                  <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? "Saving…" : "Save changes"}
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <SectionTitle title="Admins" subtitle="Logins linked to this company" />
            {company.admins?.length ? (
              <ul className="divide-y divide-slate-100">
                {company.admins.map((a: any) => (
                  <li key={a.email} className="flex items-center gap-3 py-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0D1E56]/10 text-[#0D1E56]">
                      <UserRound className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900 truncate">{a.full_name || a.email}</p>
                      <p className="text-xs text-slate-500 truncate">{a.email}</p>
                    </div>
                    <Pill tone="lilac">{a.role === "company_admin" ? "Company admin" : a.role}</Pill>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">No logins linked.</p>
            )}
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <SectionTitle
              title="Billing"
              subtitle={
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3" /> Synced from Stripe
                </span>
              }
            />
            <div className="space-y-2">
              <ReadOnly label="Status" value={<Pill tone={status.tone}>{company.subscription_status || "No plan"}</Pill>} />
              <ReadOnly label="Plan" value={company.subscription_plan || "—"} />
              <ReadOnly label="Next bill" value={fmt(company.next_bill)} />
              <ReadOnly
                label="Stripe customer"
                value={<span className="font-mono text-xs">{company.stripe_customer_id || "—"}</span>}
              />
            </div>
            <p className="mt-3 flex items-start gap-2 text-xs text-slate-500">
              <CreditCard className="h-4 w-4 shrink-0" />
              Change plans or refunds in the Stripe dashboard; this updates automatically.
            </p>
          </Card>

          <Card className="p-6 border-rose-100" style={{ background: "#FFF9FA" }}>
            <SectionTitle title="Account controls" />
            <div className="space-y-3">
              {closed ? (
                <button
                  type="button"
                  onClick={() => act("reactivate")}
                  disabled={!!busy}
                  className="w-full flex items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-100 hover:ring-emerald-200 disabled:opacity-60"
                >
                  <PlayCircle className="h-5 w-5 text-emerald-600" />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-slate-900">
                      {busy === "reactivate" ? "Reactivating…" : "Reactivate"}
                    </span>
                    <span className="block text-xs text-slate-500">Bring the portal back online</span>
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirm("suspend")}
                  disabled={!!busy}
                  className="w-full flex items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-100 hover:ring-amber-200 disabled:opacity-60"
                >
                  <PauseCircle className="h-5 w-5 text-amber-600" />
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-slate-900">Suspend</span>
                    <span className="block text-xs text-slate-500">Portal offline, plan stops renewing, data kept</span>
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setConfirm("delete")}
                disabled={!!busy}
                className="w-full flex items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-100 hover:ring-rose-200 disabled:opacity-60"
              >
                <Trash2 className="h-5 w-5 text-rose-600" />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-rose-700">Delete permanently</span>
                  <span className="block text-xs text-slate-500">Cancels Stripe and erases all data</span>
                </span>
              </button>
            </div>
          </Card>
        </div>
      </form>

      {/* Confirm dialog */}
      {confirm && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => !busy && setConfirm(null)} />
          <div className="relative w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl animate-[dash-pop_0.3s_ease-out]">
            <p className="text-4xl">{confirm === "delete" ? "🗑️" : "⏸️"}</p>
            <h3 className="dash-display mt-2 text-xl font-bold text-slate-900">
              {confirm === "delete" ? `Delete ${company.name}?` : `Suspend ${company.name}?`}
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-600 list-disc pl-5">
              {confirm === "delete" ? (
                <>
                  <li>Their subscription is cancelled immediately in Stripe.</li>
                  <li>All {company.stats?.assessments ?? 0} assessments and student records are erased.</li>
                  <li>Their admin logins and logo are deleted.</li>
                  <li>This cannot be undone.</li>
                </>
              ) : (
                <>
                  <li>Their student portal goes offline.</li>
                  <li>Their plan stops renewing at the end of the paid period.</li>
                  <li>All data is kept; you or they can reactivate any time.</li>
                </>
              )}
            </ul>
            {confirm === "delete" && (
              <label className="mt-5 block text-sm font-semibold text-slate-700">
                Type <span className="text-rose-600">{company.name}</span> to confirm
                <input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder={company.name}
                  className={inputCls + " mt-1.5 font-normal focus:ring-rose-100"}
                />
              </label>
            )}
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setConfirm(null)} disabled={!!busy}>
                Cancel
              </Button>
              <button
                onClick={() => act(confirm)}
                disabled={!!busy || (confirm === "delete" && typed.trim() !== company.name)}
                className="inline-flex h-11 items-center gap-2 rounded-2xl px-5 text-sm font-semibold text-white transition disabled:opacity-40 disabled:pointer-events-none"
                style={{ background: confirm === "delete" ? "#E11D48" : "#D97706" }}
              >
                {busy && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
                {confirm === "delete" ? (busy ? "Deleting…" : "Delete forever") : busy ? "Suspending…" : "Suspend"}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed right-4 top-4 z-[60] animate-[dash-pop_0.3s_ease-out]">
          <div
            className={`rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${
              toast.error ? "bg-rose-600" : "bg-slate-900"
            }`}
          >
            {toast.error ? "⚠️ " : ""}
            {toast.text}
          </div>
        </div>
      )}
    </div>
  );
}
