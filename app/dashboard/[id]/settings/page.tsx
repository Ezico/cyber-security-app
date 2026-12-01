"use client";
import React, { useEffect, useState } from "react";
import { createAdminClient } from "@/utils/supabaseAdmin";
import {
  Save,
  Upload,
  Building2,
  Palette,
  CalendarDays,
  Crown,
  ShieldCheck,
  ExternalLink,
  TriangleAlert,
  ArrowRight,
  UserRound,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import AccountPanel from "@/components/dashboard/AccountPanel";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useBrand, tint, onColor, initials } from "@/components/dashboard/brand";
import {
  Card,
  Button,
  SectionTitle,
  EmptyState,
  IconBlob,
  Pill,
  Skeleton,
} from "@/components/dashboard/ui";

function Field ({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
  <label className="block">
    <span className="mb-1.5 block text-sm font-semibold text-slate-700">
      {label}
    </span>
    {children}
    {hint && <span className="mt-1.5 block text-xs text-slate-500">{hint}</span>}
  </label>
);
}

const CompanySettings = () => {
  const brand = useBrand();
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [deleting, setDeleting] = useState(false);
  const supabaseAdmin = createAdminClient();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [showSchedulingPreview, setShowSchedulingPreview] = useState(false);

  const slug = params?.id as string;
  const [loading, setLoading] = useState(true);

  const showMessage = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(null), 5000);
  };

  // Fetch company data
  useEffect(() => {
    const fetchCompany = async () => {
      setLoading(true);
      const { data, error } = await supabaseAdmin
        .from("companies")
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) {
        console.error("Error fetching company:", error);
      } else {
        setProfile({
          name: data.name,
          slug: data.slug,
          primaryColor: data.branding_colors?.primary || "#0C1E56",
          secondaryColor: data.branding_colors?.secondary || "#9FB8CF",
          logo: data.logo_url,
          website: data.website_url,
          industry: data.industry,
          contactEmail: data.contact_email,
          contactPhone: data.contact_phone,
          subscription_status: data.subscription_status,
          stripe_customer_id: data.stripe_customer_id,
          stripe_subscription_id: data.stripe_subscription_id,
          subscription_plan: data.subscription_plan,
          next_bill: data.next_bill,
          // New scheduling fields
          schedulingLink: data.scheduling_link || "",
          schedulingDescription:
            data.scheduling_description ||
            "Schedule a call with our team to discuss your assessment results and career opportunities.",
        });
      }
      setLoading(false);
    };

    if (slug) fetchCompany();
  }, [slug]);

  // Handle profile form changes
  const handleProfileChange = (field: string, value: string) => {
    setProfile((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = async (event: any) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setMessage(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("slug", slug);

    try {
      const res = await fetch("/api/upload-logo", {
        method: "POST",
        body: formData,
        credentials: "same-origin",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        console.error("Logo upload failed:", data.error);
        showMessage(`❌ ${data.error || "Logo upload failed. Please try again."}`);
      } else {
        // The route also saves logo_url on the company, so it survives a refresh.
        setProfile((prev: any) => ({ ...prev, logo: data.url }));
        showMessage("✅ Logo uploaded and saved!");
        router.refresh(); // update sidebar logo
      }
    } catch (err) {
      console.error("Logo upload failed:", err);
      showMessage("❌ Logo upload failed. Please try again.");
    } finally {
      setUploading(false);
      event.target.value = ""; // allow re-selecting the same file
    }
  };

  const handleSaveProfile = async () => {
    if (!profile) return;
    setSaving(true);
    setMessage(null);

    // Saved through a server route that checks you're this company's admin
    // (the browser's public key isn't allowed to write to companies).
    try {
      const res = await fetch(`/api/company/${encodeURIComponent(slug)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          name: profile.name,
          website_url: profile.website,
          industry: profile.industry,
          contact_email: profile.contactEmail,
          contact_phone: profile.contactPhone,
          branding_colors: {
            primary: profile.primaryColor,
            secondary: profile.secondaryColor,
          },
          logo_url: profile.logo || null,
          scheduling_link: profile.schedulingLink,
          scheduling_description: profile.schedulingDescription,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        console.error("Error updating company:", data.error);
        showMessage(`❌ ${data.error || "Failed to save changes."}`);
      } else {
        showMessage("✅ Changes saved successfully!");
        router.refresh(); // update sidebar colours
      }
    } catch (err) {
      console.error("Error updating company:", err);
      showMessage("❌ Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCompany = async () => {
    const supabase = createClientComponentClient();
    if (deleteConfirmation !== profile?.name) {
      showMessage(
        "❌ Please type the company name exactly to confirm deletion."
      );
      return;
    }

    setDeleting(true);

    try {
      // Step 1: Get the current user's email for logging out
      const {
        data: { user },
      } = await supabase.auth.getUser();

      // Step 2: Delete the company from the database
      const res = await fetch(`/api/company/${encodeURIComponent(slug)}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      const deleteError = res.ok
        ? null
        : (await res.json().catch(() => ({}))).error || res.statusText;

      if (deleteError) {
        console.error("Error deleting company:", deleteError);
        showMessage("❌ Failed to delete company. Please try again.");
        setDeleting(false);
        return;
      }

      // Step 3: Sign out the user
      const { error: signOutError } = await supabase.auth.signOut();

      if (signOutError) {
        console.error("Error signing out:", signOutError);
        // Continue with redirect even if sign out fails
      }

      // Step 4: Show success message and redirect
      showMessage("✅ Company deleted successfully. Redirecting...");

      // Step 5: Redirect to home page
      setTimeout(() => {
        router.push("/");
        router.refresh(); // Refresh the router to clear any cached data
      }, 2000);
    } catch (error) {
      console.error("Error in delete process:", error);
      showMessage("❌ An unexpected error occurred.");
      setDeleting(false);
    }
  };

  const profileCompletion = () => {
    const fields = [
      profile.website,
      profile.industry,
      profile.logo,
      profile.contactEmail,
      profile.subscription_status,
    ];
    const completed = fields.filter(
      (field) => field && field.trim() !== ""
    ).length;
    return (completed / fields.length) * 100;
  };

  // Test the scheduling link
  const testSchedulingLink = () => {
    if (profile.schedulingLink) {
      window.open(profile.schedulingLink, "_blank", "noopener,noreferrer");
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-16 w-72" />
        <Skeleton className="h-14 rounded-3xl" />
        <Skeleton className="h-[28rem] rounded-3xl" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-5xl mx-auto">
        <Card className="p-6">
          <EmptyState
            emoji="🤔"
            title="We couldn't load your company"
            body="Refresh the page, or sign in again if the problem continues."
          />
        </Card>
      </div>
    );
  }

  const completion = Math.round(profileCompletion());
  const formatBillDate = (d?: string | null) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      : "—";
  const isActive = (profile?.subscription_status || "").toLowerCase() === "active";
  const isError = message?.startsWith("❌");

  const TABS = [
    { id: "profile", label: "Profile", icon: Building2 },
    { id: "branding", label: "Branding", icon: Palette },
    { id: "calls", label: "Call booking", icon: CalendarDays },
    { id: "subscription", label: "Plan", icon: Crown },
    { id: "security", label: "Account", icon: ShieldCheck },
  ];
  const savesProfile = ["profile", "branding", "calls"].includes(activeTab);

  const inputCls =
    "h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 disabled:bg-slate-50 disabled:text-slate-500";
  const ring = { ["--tw-ring-color" as any]: tint(brand.primary, 0.2), borderColor: undefined };

  const colorField = (
    label: string,
    field: "primaryColor" | "secondaryColor"
  ) => (
    <Field label={label}>
      <div className="flex items-center gap-2">
        <span
          className="relative h-11 w-11 shrink-0 overflow-hidden rounded-2xl ring-1 ring-slate-200"
          style={{ background: profile[field] }}
        >
          <input
            type="color"
            value={/^#[0-9a-f]{6}$/i.test(profile[field]) ? profile[field] : "#000000"}
            onChange={(e) => handleProfileChange(field, e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            aria-label={`${label} picker`}
          />
        </span>
        <input
          type="text"
          value={profile[field]}
          onChange={(e) => handleProfileChange(field, e.target.value)}
          className={inputCls + " font-mono uppercase"}
          style={ring}
        />
      </div>
    </Field>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-24 dash-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="dash-display text-3xl font-extrabold text-slate-900 tracking-tight">
            Settings ⚙️
          </h1>
          <p className="text-slate-500 mt-1">
            Make the portal feel like yours.
          </p>
        </div>
        <Card className="flex items-center gap-3 px-4 py-3">
          <div
            className="h-11 w-11 rounded-full grid place-items-center"
            style={{
              background: `conic-gradient(${brand.primary} ${completion}%, ${tint(
                brand.primary,
                0.12
              )} 0)`,
            }}
          >
            <div className="h-8 w-8 rounded-full bg-white grid place-items-center text-[11px] font-bold text-slate-800">
              {completion}%
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Profile complete</p>
            <p className="text-xs text-slate-500">
              {completion === 100 ? "All done, nice! 🎉" : "Fill in the gaps to go live"}
            </p>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto rounded-3xl bg-white p-1.5 shadow-sm border border-slate-100">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all ${
                active ? "shadow-sm" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
              style={
                active
                  ? { background: brand.primary, color: onColor(brand.primary) }
                  : undefined
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          );
        })}
      </div>

      {/* PROFILE */}
      {activeTab === "profile" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-6 space-y-5">
            <SectionTitle title="Company" subtitle="The basics students see" />
            <Field label="Company name" hint="Contact support to change your company name.">
              <input disabled type="text" value={profile.name} className={inputCls} />
            </Field>
            <Field label="Portal link" hint="Your unique company link.">
              <div className="flex h-11 items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm">
                <span className="text-slate-400 truncate">cybercareerpaths.co/c/</span>
                <span className="font-semibold text-slate-700">{profile.slug}</span>
              </div>
            </Field>
            <Field label="Website">
              <input
                type="url"
                value={profile.website || ""}
                placeholder="https://yourcompany.com"
                onChange={(e) => handleProfileChange("website", e.target.value)}
                className={inputCls}
                style={ring}
              />
            </Field>
            <Field label="Industry">
              <select
                value={profile.industry || ""}
                onChange={(e) => handleProfileChange("industry", e.target.value)}
                className={inputCls}
                style={ring}
              >
                <option value="" disabled>
                  Choose an industry
                </option>
                {["Technology", "Finance", "Healthcare", "Education", "Government", "Other"].map(
                  (i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  )
                )}
              </select>
            </Field>
          </Card>

          <Card className="p-6 space-y-5">
            <SectionTitle title="Contact" subtitle="How students and our team reach you" />
            <Field label="Contact email" hint="Also the primary admin for this company.">
              <input
                type="email"
                value={profile.contactEmail || ""}
                placeholder="hello@yourcompany.com"
                onChange={(e) => handleProfileChange("contactEmail", e.target.value)}
                className={inputCls}
                style={ring}
              />
            </Field>
            <Field label="Contact phone">
              <input
                type="tel"
                value={profile.contactPhone || ""}
                placeholder="+1 555 000 0000"
                onChange={(e) => handleProfileChange("contactPhone", e.target.value)}
                className={inputCls}
                style={ring}
              />
            </Field>
            <div className="rounded-2xl p-4 flex items-start gap-3" style={{ background: tint(brand.primary, 0.07) }}>
              <IconBlob icon={UserRound} color={brand.primary} size="sm" />
              <div className="text-sm">
                <p className="font-semibold text-slate-800">Company admin</p>
                <p className="text-slate-500 break-all">
                  {profile.contactEmail || "Add a contact email above"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* BRANDING */}
      {activeTab === "branding" && (
        <div className="grid lg:grid-cols-5 gap-6">
          <Card className="p-6 space-y-6 lg:col-span-3">
            <SectionTitle title="Logo & colours" subtitle="Used across your portal and dashboard" />

            <div className="flex items-center gap-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 grid place-items-center">
                {profile.logo ? (
                  <img src={profile.logo} alt="Company logo" className="h-full w-full object-cover" />
                ) : (
                  <span className="dash-display text-2xl font-bold text-slate-300">
                    {initials(profile.name)}
                  </span>
                )}
              </div>
              <div>
                <label
                  className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-2xl px-4 text-sm font-semibold transition ${
                    uploading ? "pointer-events-none opacity-60" : "hover:brightness-95"
                  }`}
                  style={{ background: tint(brand.primary, 0.1), color: brand.primary }}
                >
                  <Upload className="h-4 w-4" />
                  {uploading ? "Uploading…" : profile.logo ? "Replace logo" : "Upload logo"}
                  <input
                    type="file"
                    className="hidden"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleLogoUpload}
                    disabled={uploading}
                  />
                </label>
                <p className="mt-1.5 text-xs text-slate-500">PNG, JPG, WebP or SVG, up to 2 MB. Saves instantly.</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {colorField("Primary colour", "primaryColor")}
              {colorField("Secondary colour", "secondaryColor")}
            </div>
          </Card>

          {/* Live preview */}
          <Card className="p-6 lg:col-span-2">
            <SectionTitle title="Live preview" subtitle="Your student portal" />
            <div
              className="rounded-3xl p-5 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${profile.primaryColor}, ${profile.secondaryColor})`,
                color: onColor(profile.primaryColor || "#000"),
              }}
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20" />
              <div className="relative flex items-center gap-2">
                <div className="h-9 w-9 overflow-hidden rounded-xl bg-white/90 grid place-items-center text-xs font-bold text-slate-700">
                  {profile.logo ? (
                    <img src={profile.logo} alt="" className="h-full w-full object-cover" />
                  ) : (
                    initials(profile.name)
                  )}
                </div>
                <span className="text-sm font-bold">{profile.name}</span>
              </div>
              <p className="relative dash-display mt-6 text-xl font-extrabold leading-tight">
                Find your perfect cyber career 🚀
              </p>
              <span className="relative mt-4 inline-flex rounded-xl bg-white px-3 py-2 text-xs font-bold" style={{ color: profile.primaryColor }}>
                Start assessment →
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Colours update here as you pick them. Hit save to publish.
            </p>
          </Card>
        </div>
      )}

      {/* CALL BOOKING */}
      {activeTab === "calls" && (
        <div className="grid lg:grid-cols-5 gap-6">
          <Card className="p-6 space-y-5 lg:col-span-3">
            <SectionTitle
              title="Let candidates book a call"
              subtitle="Shown on their results page after the assessment"
            />
            <Field label="Scheduling link" hint="Calendly, Acuity, Google Calendar, Microsoft Bookings…">
              <input
                type="url"
                value={profile.schedulingLink}
                onChange={(e) => handleProfileChange("schedulingLink", e.target.value)}
                placeholder="https://calendly.com/your-company/30min"
                className={inputCls}
                style={ring}
              />
            </Field>
            <Field label="What's the call about?" hint="Appears next to the booking button.">
              <textarea
                value={profile.schedulingDescription}
                onChange={(e) => handleProfileChange("schedulingDescription", e.target.value)}
                rows={4}
                placeholder="Describe what candidates can expect from this call…"
                className={inputCls.replace("h-11", "") + " py-3 resize-none"}
                style={ring}
              />
            </Field>
            <Button
              variant="soft"
              size="sm"
              onClick={testSchedulingLink}
              disabled={!profile.schedulingLink}
            >
              <ExternalLink className="h-4 w-4" /> Test link
            </Button>
          </Card>

          <Card className="p-6 lg:col-span-2">
            <SectionTitle title="Preview" subtitle="What candidates see" />
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-5">
              <IconBlob icon={CalendarDays} color={profile.primaryColor} />
              <p className="dash-display mt-3 font-bold text-slate-900">Schedule a call</p>
              <p className="mt-1 text-sm text-slate-600">
                {profile.schedulingDescription ||
                  "Schedule a call with our team to discuss your assessment results and career opportunities."}
              </p>
              <a
                href={profile.schedulingLink || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold ${
                  profile.schedulingLink ? "" : "pointer-events-none opacity-50"
                }`}
                style={{
                  background: profile.primaryColor,
                  color: onColor(profile.primaryColor || "#000"),
                }}
              >
                <CalendarDays className="h-4 w-4" /> Book a call
              </a>
            </div>
          </Card>
        </div>
      )}

      {/* PLAN */}
      {activeTab === "subscription" && (
        <Card className="p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <IconBlob icon={Crown} tone="lilac" size="lg" />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="dash-display text-2xl font-extrabold text-slate-900">
                  {profile?.subscription_plan || "No plan yet"}
                </p>
                <Pill tone={isActive ? "mint" : "sun"}>
                  {profile?.subscription_status || "Inactive"}
                </Pill>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                {isActive
                  ? `Next bill on ${formatBillDate(profile?.next_bill)}`
                  : "Pick a plan to unlock your student portal."}
              </p>
            </div>
            <Link href={`/dashboard/${slug}/billing`}>
              <Button>
                {profile?.stripe_subscription_id ? "Manage plan" : "Choose a plan"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* ACCOUNT */}
      {activeTab === "security" && <AccountPanel slug={slug} />}

      {/* Sticky save bar for profile-type tabs */}
      {savesProfile && (
        <div className="fixed inset-x-0 bottom-4 z-30 px-4 lg:pl-80">
          <div className="mx-auto max-w-5xl flex items-center justify-between gap-3 rounded-3xl bg-white/90 backdrop-blur border border-slate-100 px-5 py-3 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.3)]">
            <p className="text-sm text-slate-500 hidden sm:block">
              Changes are saved when you hit save ✨
            </p>
            <Button onClick={handleSaveProfile} disabled={saving} className="ml-auto">
              {saving ? (
                <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </div>
      )}

      {/* Toast */}
      {message && (
        <div className="fixed right-4 top-4 z-[60] animate-[dash-pop_0.3s_ease-out]">
          <div
            className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold shadow-lg ${
              isError ? "bg-rose-600 text-white" : "bg-slate-900 text-white"
            }`}
          >
            {message.replace(/^(✅|❌)\s*/, isError ? "⚠️ " : "🎉 ")}
          </div>
        </div>
      )}

    </div>
  );
};

export default CompanySettings;
