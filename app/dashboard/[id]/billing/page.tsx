"use client";
import { useState, useEffect, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import {
  Crown,
  CreditCard,
  Receipt,
  Check,
  ArrowRight,
  LifeBuoy,
  Infinity as InfinityIcon,
  PartyPopper,
  TriangleAlert,
  X,
  FileDown,
} from "lucide-react";
import { fetchCompanySubscription } from "@/utils/billing";
import { useBrand, tint, onColor } from "@/components/dashboard/brand";
import {
  Card,
  Button,
  SectionTitle,
  IconBlob,
  Pill,
  Skeleton,
  type Tone,
} from "@/components/dashboard/ui";

const PRICE = 29; // USD / month — matches STRIPE_MONTHLY_PRICE_ID

const STATUS: Record<string, { label: string; tone: Tone }> = {
  active: { label: "Active", tone: "mint" },
  trialing: { label: "Trial", tone: "sky" },
  past_due: { label: "Payment due", tone: "sun" },
  unpaid: { label: "Unpaid", tone: "rose" },
  incomplete: { label: "Incomplete", tone: "sun" },
  canceled: { label: "Cancelled", tone: "rose" },
};

const planFeatures = [
  { text: "Unlimited student assessments", emoji: "🎯" },
  { text: "Analytics dashboard", emoji: "📊" },
  { text: "Your logo & brand colours", emoji: "🎨" },
  { text: "Priority email support", emoji: "💌" },
];

const BillingPage = () => {
  const brand = useBrand();
  const [subscription, setSubscription] = useState<any>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const params = useParams();
  const search = useSearchParams();
  const slug = params?.id as string;
  const [notice, setNotice] = useState<"success" | "canceled" | null>(
    search.get("success") ? "success" : search.get("canceled") ? "canceled" : null
  );

  useEffect(() => {
    const loadBilling = async () => {
      setLoading(true);
      try {
        const sub = await fetchCompanySubscription(slug);
        setSubscription(sub);
        if (sub?.stripe_customer_id) {
          const res = await fetch("/api/stripe/invoices", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ slug }),
          });
          const { invoices } = await res.json();
          setInvoices(invoices || []);
        }
      } catch (err) {
        console.error("Error loading billing:", err);
      } finally {
        setLoading(false);
      }
    };
    loadBilling();
  }, []);

  const redirectTo = async (endpoint: string, body: object) => {
    setProcessing(true);
    setError(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const { url, error } = await res.json();
      if (error) throw new Error(error);
      if (!url) throw new Error("Stripe didn't return a link. Please try again.");
      window.location.href = url;
    } catch (e: any) {
      console.error(e);
      setError(e?.message || "Something went wrong. Please try again.");
      setProcessing(false);
    }
  };

  const handleSubscribe = () =>
    redirectTo("/api/stripe/checkout", {
      slug,
      successUrl: `${window.location.origin}/dashboard/${slug}/billing?success=true`,
      cancelUrl: `${window.location.origin}/dashboard/${slug}/billing?canceled=true`,
    });

  const handlePortal = () =>
    redirectTo("/api/stripe/portal", {
      slug,
      cancelUrl: `${window.location.origin}/dashboard/${slug}/billing`,
    });

  const status: string = (subscription?.subscription_status || "").toLowerCase();
  const isActive = status === "active" || status === "trialing";
  const hasHistory = !!subscription?.stripe_subscription_id;
  const isFirstTime = !hasHistory;
  const statusInfo = STATUS[status];

  const fmtDate = (d?: string | number | null) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      : "—";

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <Skeleton className="h-16 w-80" />
        <Skeleton className="h-56 rounded-[2rem]" />
        <div className="grid lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 rounded-3xl lg:col-span-2" />
          <Skeleton className="h-64 rounded-3xl" />
        </div>
      </div>
    );
  }

  const fg = onColor(brand.primary);

  return (
    <div className="max-w-6xl mx-auto space-y-6 dash-enter">
      {/* Header */}
      <div>
        <h1 className="dash-display text-3xl font-extrabold text-slate-900 tracking-tight">
          Plan & billing 💳
        </h1>
        <p className="text-slate-500 mt-1">One simple plan. No per-seat surprises.</p>
      </div>

      {/* Return-from-Stripe / error notices */}
      {(notice || error) && (
        <div
          className={`flex items-start gap-3 rounded-3xl px-5 py-4 ${
            error || notice === "canceled"
              ? "bg-amber-50 text-amber-800"
              : "bg-emerald-50 text-emerald-800"
          }`}
        >
          {error || notice === "canceled" ? (
            <TriangleAlert className="h-5 w-5 mt-0.5 shrink-0" />
          ) : (
            <PartyPopper className="h-5 w-5 mt-0.5 shrink-0" />
          )}
          <p className="text-sm font-medium flex-1">
            {error
              ? error
              : notice === "success"
              ? "You're subscribed! 🎉 It can take a few seconds for your plan to show as active. Refresh if it hasn't updated."
              : "Checkout was cancelled. No charge was made."}
          </p>
          <button
            onClick={() => {
              setNotice(null);
              setError(null);
            }}
            className="rounded-lg p-1 opacity-60 hover:opacity-100"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Plan hero */}
      <section
        className="relative overflow-hidden rounded-[2rem] p-6 sm:p-8 shadow-[0_20px_40px_-20px_rgba(15,23,42,0.35)]"
        style={{
          background: `linear-gradient(135deg, ${brand.primary} 0%, ${tint(
            brand.primary,
            0.85
          )} 50%, ${brand.secondary} 130%)`,
          color: fg,
        }}
      >
        <div
          aria-hidden
          className="absolute -right-12 -top-12 h-52 w-52 rounded-full opacity-20"
          style={{ background: fg }}
        />
        <div className="relative flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">
                <Crown className="h-3.5 w-3.5" />
                {isActive ? "Your plan" : "Cyber Career Paths plan"}
              </span>
              {statusInfo && <Pill tone={statusInfo.tone}>{statusInfo.label}</Pill>}
            </div>
            <p className="dash-display mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
              ${PRICE}
              <span className="text-lg font-semibold opacity-80">/month</span>
            </p>
            <p className="mt-2 opacity-85">
              {isActive
                ? `Renews on ${fmtDate(subscription?.next_bill)}`
                : status === "canceled"
                ? "Your plan was cancelled. Resubscribe any time to switch your portal back on."
                : status === "past_due" || status === "unpaid"
                ? "Your last payment didn't go through. Update your card to keep things running."
                : "Everything you need to run your student career portal."}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:w-60">
            {isActive || status === "past_due" || status === "unpaid" ? (
              <Button variant="white" onClick={handlePortal} disabled={processing}>
                <CreditCard className="h-4 w-4" />
                {processing ? "Opening…" : "Manage billing"}
              </Button>
            ) : (
              <Button variant="white" onClick={handleSubscribe} disabled={processing}>
                {processing ? "Opening checkout…" : isFirstTime ? "Start subscription" : "Subscribe again"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
            <p className="text-xs opacity-75 text-center">
              {isActive
                ? "Update your card, download invoices or cancel"
                : "Secure checkout with Stripe · cancel anytime"}
            </p>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* What's included */}
        <Card className="p-6 lg:col-span-2">
          <SectionTitle
            title={isActive ? "Your plan includes" : "What you get"}
            subtitle="Everything, for one flat price"
          />
          <div className="grid sm:grid-cols-2 gap-3">
            {planFeatures.map((f) => (
              <div
                key={f.text}
                className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3"
              >
                <span className="text-xl">{f.emoji}</span>
                <span className="text-sm font-medium text-slate-700">{f.text}</span>
                <Check className="ml-auto h-4 w-4 text-emerald-500" />
              </div>
            ))}
          </div>
          <div
            className="mt-4 flex items-start gap-3 rounded-2xl p-4"
            style={{ background: tint(brand.primary, 0.07) }}
          >
            <IconBlob icon={InfinityIcon} color={brand.primary} size="sm" />
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-800">Unlimited usage.</span>{" "}
              Unlimited assessments and team members. No hidden fees or per-seat
              charges.
            </p>
          </div>
        </Card>

        {/* Right column */}
        <div className="space-y-6">
          <Card className="p-6">
            <SectionTitle
              title="Invoices"
              action={
                invoices.length > 0 && (
                  <button
                    onClick={handlePortal}
                    className="text-sm font-semibold hover:underline"
                    style={{ color: brand.primary }}
                  >
                    View all
                  </button>
                )
              }
            />
            {invoices.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-3xl">🧾</p>
                <p className="mt-2 text-sm text-slate-500">
                  {hasHistory ? "No invoices yet." : "Invoices appear here after you subscribe."}
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {invoices.slice(0, 4).map((inv) => (
                  <li
                    key={inv.id}
                    className="flex items-center gap-3 rounded-2xl px-3 py-2.5 hover:bg-slate-50"
                  >
                    <IconBlob icon={Receipt} tone="mint" size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        ${(inv.amount / 100).toFixed(2)}
                      </p>
                      <p className="text-xs text-slate-500">{fmtDate(inv.date)}</p>
                    </div>
                    <Pill tone={inv.status === "paid" ? "mint" : "sun"}>{inv.status}</Pill>
                    {inv.pdf_url && (
                      <a
                        href={inv.pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl p-2 text-slate-400 hover:bg-white hover:text-slate-700"
                        aria-label="Download PDF"
                      >
                        <FileDown className="h-4 w-4" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-3">
              <IconBlob icon={LifeBuoy} tone="peach" />
              <div>
                <p className="dash-display font-bold text-slate-900">Need a hand?</p>
                <p className="mt-1 text-sm text-slate-500">
                  Questions about billing? Book a quick chat with our team.
                </p>
                <a
                  href="https://cybercareerpaths.as.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all"
                  style={{ color: brand.primary }}
                >
                  Contact support <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// useSearchParams needs a Suspense boundary for production builds.
export default function BillingPageWrapper() {
  return (
    <Suspense fallback={null}>
      <BillingPage />
    </Suspense>
  );
}
