"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  UserRound,
  Building2,
  KeyRound,
  DoorOpen,
  Trash2,
  ShieldCheck,
  Mail,
  CalendarDays,
  Clock,
  Check,
  ArrowLeft,
  X,
} from "lucide-react";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { signOut } from "@/utils/logout";
import { useBrand, tint } from "./brand";
import { Card, Button, SectionTitle, IconBlob, Pill, Skeleton } from "./ui";

type Info = {
  company: {
    id: string;
    name: string;
    slug: string;
    created_at: string;
    subscription_status: string | null;
    subscription_plan: string | null;
    next_bill: string | null;
    closed_at?: string | null;
  };
  account: {
    full_name: string | null;
    email: string | null;
    phone: string | null;
    role: string | null;
    created_at: string | null;
    last_sign_in_at: string | null;
  };
};

const fmt = (d?: string | null, withTime = false) =>
  d
    ? new Date(d).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
      })
    : "—";

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 py-3">
      <Icon className="h-4 w-4 text-slate-400 shrink-0" />
      <span className="text-sm text-slate-500 w-32 shrink-0">{label}</span>
      <span className="text-sm font-medium text-slate-900 min-w-0 break-words">
        {value}
      </span>
    </div>
  );
}

const REASONS = [
  "We're not hiring or running programmes right now",
  "It's too expensive",
  "We're switching to another tool",
  "Missing features we need",
  "Just testing / set up by mistake",
  "Other",
];

export default function AccountPanel({ slug }: { slug: string }) {
  const brand = useBrand();
  const router = useRouter();
  const [info, setInfo] = useState<Info | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [dialog, setDialog] = useState(false);

  useEffect(() => {
    fetch(`/api/company/${encodeURIComponent(slug)}`, { credentials: "same-origin" })
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || "Couldn't load account");
        setInfo(j);
      })
      .catch((e) => setLoadError(e.message));
  }, [slug]);

  const sendReset = async () => {
    if (!info?.account.email) return;
    setResetSent("sending");
    const { error } = await createAdminClient().auth.resetPasswordForEmail(
      info.account.email,
      { redirectTo: `${window.location.origin}/auth/reset-password` }
    );
    setResetSent(error ? "error" : "sent");
  };

  if (loadError) {
    return (
      <Card className="p-6 text-sm text-rose-600">⚠️ {loadError}</Card>
    );
  }
  if (!info) {
    return (
      <div className="grid lg:grid-cols-2 gap-6">
        <Skeleton className="h-64 rounded-3xl" />
        <Skeleton className="h-64 rounded-3xl" />
      </div>
    );
  }

  const { company, account } = info;
  const closed = !!company.closed_at;
  const status = (company.subscription_status || "").toLowerCase();

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <SectionTitle title="You" subtitle="The admin signed in right now" />
          <div className="divide-y divide-slate-100">
            <Row icon={UserRound} label="Name" value={account.full_name || "—"} />
            <Row icon={Mail} label="Email" value={account.email || "—"} />
            <Row
              icon={ShieldCheck}
              label="Role"
              value={
                <Pill tone="lilac">
                  {account.role === "company_admin" ? "Company admin" : account.role || "—"}
                </Pill>
              }
            />
            <Row icon={CalendarDays} label="Member since" value={fmt(account.created_at)} />
            <Row icon={Clock} label="Last sign-in" value={fmt(account.last_sign_in_at, true)} />
          </div>
          <div className="mt-4 rounded-2xl bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <KeyRound className="h-5 w-5 text-slate-400 shrink-0" />
            <p className="text-sm text-slate-600 flex-1">
              {resetSent === "sent"
                ? `Check ${account.email} for a link to set a new password.`
                : resetSent === "error"
                ? "Couldn't send the email. Try again in a minute."
                : "Change your password with a secure email link."}
            </p>
            <Button
              variant="soft"
              size="sm"
              onClick={sendReset}
              disabled={resetSent === "sending" || resetSent === "sent" || !account.email}
            >
              {resetSent === "sent" ? <Check className="h-4 w-4" /> : null}
              {resetSent === "sending" ? "Sending…" : resetSent === "sent" ? "Sent" : "Send reset link"}
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <SectionTitle title="Company account" subtitle={company.name} />
          <div className="divide-y divide-slate-100">
            <Row
              icon={Building2}
              label="Status"
              value={
                closed ? (
                  <Pill tone="sun">Closed {fmt(company.closed_at)}</Pill>
                ) : (
                  <Pill tone="mint">Open · portal live</Pill>
                )
              }
            />
            <Row
              icon={ShieldCheck}
              label="Plan"
              value={
                <>
                  {company.subscription_plan || "No plan"}{" "}
                  {status && (
                    <span className="text-slate-400 font-normal">({status.replace("_", " ")})</span>
                  )}
                </>
              }
            />
            <Row icon={CalendarDays} label="Created" value={fmt(company.created_at)} />
            <Row
              icon={Building2}
              label="Account ID"
              value={<span className="font-mono text-xs text-slate-500">{company.id}</span>}
            />
          </div>
        </Card>
      </div>

      {/* Leave */}
      <Card className="p-6 border-rose-100" style={{ background: "#FFF9FA" }}>
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <IconBlob icon={DoorOpen} tone="rose" />
          <div className="flex-1">
            <p className="dash-display font-bold text-slate-900">
              Close or delete your account
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Take a break and keep your data, or remove everything for good. You'll see
              exactly what happens before anything changes.
            </p>
          </div>
          <button
            onClick={() => setDialog(true)}
            disabled={closed}
            className="h-11 rounded-2xl border-2 border-rose-200 bg-white px-5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
          >
            {closed ? "Account already closed" : "Close or delete…"}
          </button>
        </div>
      </Card>

      {dialog && (
        <LeaveDialog
          info={info}
          onClose={() => setDialog(false)}
          onClosedAccount={() => {
            setDialog(false);
            setInfo({ ...info, company: { ...company, closed_at: new Date().toISOString() } });
            router.refresh(); // shell shows the "account closed" banner
          }}
        />
      )}
    </div>
  );
}

/* ---------------- Close / delete dialog ---------------- */

function LeaveDialog({
  info,
  onClose,
  onClosedAccount,
}: {
  info: Info;
  onClose: () => void;
  onClosedAccount: () => void;
}) {
  const brand = useBrand();
  const { company } = info;
  const [step, setStep] = useState<1 | 2>(1);
  const [choice, setChoice] = useState<"close" | "delete">("close");
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [agreed, setAgreed] = useState<boolean[]>([]);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const status = (company.subscription_status || "").toLowerCase();
  const paying = ["active", "trialing", "past_due"].includes(status);
  const renews = company.next_bill ? fmt(company.next_bill) : null;

  const TERMS: Record<"close" | "delete", string[]> = {
    close: [
      "My student portal link will stop working and students won't be able to take the assessment.",
      paying
        ? `My subscription won't renew. I keep access until the end of the paid period${renews ? ` (${renews})` : ""}, and there's no refund for the current period.`
        : "I don't have an active subscription, so nothing will be charged.",
      "All my company data, assessments and student records are kept, and I can reopen any time by signing in.",
    ],
    delete: [
      "My company profile, logo and settings will be permanently deleted.",
      "Every assessment and student record (names, emails, phone numbers and results) will be permanently deleted.",
      paying
        ? "My subscription is cancelled immediately, with no refund for the remaining time in the current period."
        : "Any subscription on file is cancelled.",
      "My admin login is deleted and I'll be signed out. This can't be undone, and Cyber Career Paths can't recover the data.",
      "I've downloaded or saved anything I need to keep.",
    ],
  };
  const terms = TERMS[choice];
  const allAgreed = terms.every((_, i) => agreed[i]);
  const nameOk = choice === "close" || typed.trim() === company.name;

  const submit = async () => {
    setBusy(true);
    setError(null);
    const why = [reason, details.trim()].filter(Boolean).join(": ");
    try {
      const res = await fetch(`/api/company/${encodeURIComponent(company.slug)}`, {
        method: choice === "close" ? "POST" : "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: choice === "close" ? JSON.stringify({ action: "close", reason: why }) : undefined,
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Something went wrong");
      if (choice === "close") {
        onClosedAccount();
      } else {
        await signOut("/?account=deleted");
      }
    } catch (e: any) {
      setError(e.message);
      setBusy(false);
    }
  };

  const Option = ({
    value,
    emoji,
    title,
    body,
  }: {
    value: "close" | "delete";
    emoji: string;
    title: string;
    body: string;
  }) => {
    const active = choice === value;
    const color = value === "delete" ? "#E11D48" : brand.primary;
    return (
      <button
        onClick={() => {
          setChoice(value);
          setAgreed([]);
        }}
        className="w-full text-left rounded-3xl border-2 p-4 transition-all"
        style={{
          borderColor: active ? color : "#E2E8F0",
          background: active ? tint(color, 0.05) : "white",
        }}
      >
        <div className="flex items-start gap-3">
          <span className="text-2xl">{emoji}</span>
          <div className="flex-1">
            <p className="font-bold text-slate-900">{title}</p>
            <p className="text-sm text-slate-500 mt-0.5">{body}</p>
          </div>
          <span
            className="mt-1 h-5 w-5 rounded-full border-2 grid place-items-center shrink-0"
            style={{ borderColor: active ? color : "#CBD5E1" }}
          >
            {active && <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />}
          </span>
        </div>
      </button>
    );
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => !busy && onClose()} />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[2rem] bg-white p-6 sm:p-7 shadow-2xl animate-[dash-pop_0.3s_ease-out]">
        <button
          onClick={onClose}
          disabled={busy}
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-100"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Step {step} of 2
        </p>

        {step === 1 ? (
          <>
            <h3 className="dash-display mt-1 text-2xl font-extrabold text-slate-900">
              Leaving us? 🥲
            </h3>
            <p className="mt-1 text-sm text-slate-500">Choose what should happen to {company.name}.</p>
            <div className="mt-5 space-y-3">
              <Option
                value="close"
                emoji="⏸️"
                title="Close account"
                body="Portal goes offline and your plan stops renewing. Your data is kept so you can come back."
              />
              <Option
                value="delete"
                emoji="🗑️"
                title="Delete permanently"
                body="Erase your company and all student data right now. This can't be undone."
              />
            </div>

            <label className="mt-5 block">
              <span className="text-sm font-semibold text-slate-700">
                Why are you leaving? <span className="font-normal text-slate-400">(optional)</span>
              </span>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm"
              >
                <option value="">Prefer not to say</option>
                {REASONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            {reason && (
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={2}
                placeholder="Anything we could do better? (optional)"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm resize-none"
              />
            )}

            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={onClose}>
                Never mind
              </Button>
              <Button onClick={() => setStep(2)}>Continue</Button>
            </div>
          </>
        ) : (
          <>
            <h3 className="dash-display mt-1 text-2xl font-extrabold text-slate-900">
              {choice === "close" ? "Close your account" : "Delete everything"}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Please read and confirm each point.
            </p>

            <div
              className="mt-5 rounded-3xl p-4 space-y-3"
              style={{ background: choice === "delete" ? "#FFF1F2" : tint(brand.primary, 0.06) }}
            >
              {terms.map((t, i) => (
                <label key={i} className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!agreed[i]}
                    onChange={(e) => {
                      const next = [...agreed];
                      next[i] = e.target.checked;
                      setAgreed(next);
                    }}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded-md"
                    style={{ accentColor: choice === "delete" ? "#E11D48" : brand.primary }}
                  />
                  <span className="text-sm text-slate-700">{t}</span>
                </label>
              ))}
            </div>

            {choice === "delete" && (
              <label className="mt-5 block text-sm font-semibold text-slate-700">
                Type <span className="text-rose-600">{company.name}</span> to confirm
                <input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder={company.name}
                  className="mt-1.5 h-11 w-full rounded-2xl border border-slate-200 px-4 text-sm font-normal focus:outline-none focus:ring-4 focus:ring-rose-100"
                />
              </label>
            )}

            {error && (
              <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">⚠️ {error}</p>
            )}

            <div className="mt-6 flex items-center justify-between gap-2">
              <Button variant="ghost" onClick={() => setStep(1)} disabled={busy}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
              <button
                onClick={submit}
                disabled={!allAgreed || !nameOk || busy}
                className="inline-flex h-11 items-center gap-2 rounded-2xl px-5 text-sm font-semibold text-white transition disabled:opacity-40 disabled:pointer-events-none hover:brightness-110"
                style={{ background: choice === "delete" ? "#E11D48" : "#D97706" }}
              >
                {busy && (
                  <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                )}
                {choice === "close" ? (
                  <>
                    <DoorOpen className="h-4 w-4" /> {busy ? "Closing…" : "Close account"}
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" /> {busy ? "Deleting…" : "Delete forever"}
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
