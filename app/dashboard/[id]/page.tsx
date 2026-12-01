"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import QRCode from "qrcode";
import {
  Copy,
  Check,
  QrCode,
  Download,
  X,
  GraduationCap,
  ClipboardCheck,
  Target,
  Crown,
  Lock,
  ArrowRight,
  Building2,
  CreditCard,
  Users,
  CircleCheck,
  Circle,
  Link2,
} from "lucide-react";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { useBrand, tint, onColor, initials } from "@/components/dashboard/brand";
import {
  Card,
  StatCard,
  Button,
  SectionTitle,
  EmptyState,
  Pill,
  IconBlob,
  Skeleton,
  type Tone,
} from "@/components/dashboard/ui";

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

const scoreTone = (score: number): Tone =>
  score >= 80 ? "mint" : score >= 60 ? "sun" : "peach";

const CompanyDashboard = () => {
  const router = useRouter();
  const brand = useBrand();
  const [company, setCompany] = useState<any>(null);
  const [setupComplete, setSetupComplete] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAssessments: 0,
    avgMatchScore: 0,
  });
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const params = useParams();

  const companyId = params?.id as string;
  const supabase = createAdminClient();

  const portalLink = () =>
    `${window.location.origin}/c/${company?.slug}/assessment`;

  // Generate QR code
  const generateQRCode = async () => {
    if (!company) return;
    try {
      const url = await QRCode.toDataURL(portalLink(), {
        width: 300,
        margin: 2,
        color: { dark: "#0f172a", light: "#ffffff" },
      });
      setQrCodeUrl(url);
      setShowQRModal(true);
    } catch (err) {
      console.error("Error generating QR code:", err);
    }
  };

  // Download QR code
  const downloadQRCode = () => {
    if (!qrCodeUrl) return;
    const link = document.createElement("a");
    link.href = qrCodeUrl;
    link.download = `${company.slug}-assessment-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor(
      Math.abs(now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
    );
    const time = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    if (diffDays === 0) return `Today, ${time}`;
    if (diffDays === 1) return `Yesterday, ${time}`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  // fetch company + stats + recent activities
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: companyData, error: companyError } = await supabase
          .from("companies")
          .select("*")
          .eq("slug", companyId)
          .single();

        if (companyError) {
          console.error("Error fetching company:", companyError);
          setLoading(false);
          return;
        }
        setCompany(companyData);

        // Check setup completion
        const tasks = [
          !!companyData,
          !!companyData.contact_email,
          !!companyData.logo_url,
          !!companyData.industry && !!companyData.website_url,
          !!companyData.subscription_status,
        ];
        setSetupComplete(tasks.every(Boolean));

        // Total Students (distinct emails per company)
        const { data: studentRows } = await supabase
          .from("assessments")
          .select("email", { count: "exact" })
          .eq("company_id", companyData.id);
        const uniqueStudents = studentRows
          ? new Set(studentRows.map((row) => row.email)).size
          : 0;

        // Total Assessments Completed
        const { count: assessmentCount } = await supabase
          .from("assessments")
          .select("*", { count: "exact", head: true })
          .eq("company_id", companyData.id)
          .not("completed_at", "is", null);

        // Avg Match Score
        const { data: scores } = await supabase
          .from("assessments")
          .select("match_score")
          .eq("company_id", companyData.id)
          .not("completed_at", "is", null);
        const avgScore =
          scores && scores.length > 0
            ? Math.round(
                scores.reduce((sum, r) => sum + r.match_score, 0) /
                  scores.length
              )
            : 0;

        setStats({
          totalStudents: uniqueStudents || 0,
          totalAssessments: assessmentCount || 0,
          avgMatchScore: avgScore,
        });

        // Recent activities (last 5 completed assessments)
        const { data: recentAssessments, error: recentError } = await supabase
          .from("assessments")
          .select("name, email, completed_at, match_score, recommended_role")
          .eq("company_id", companyData.id)
          .not("completed_at", "is", null)
          .order("completed_at", { ascending: false })
          .limit(5);

        if (recentError) {
          console.error("Error fetching recent activities:", recentError);
        } else {
          setRecentActivities(recentAssessments || []);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [companyId]);

  const handleCopyLink = () => {
    if (!company) return;
    navigator.clipboard
      .writeText(portalLink())
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => console.error("Failed to copy: ", err));
  };

  const setupTasks = [
    { id: 1, completed: true, label: "Create your company account" },
    { id: 2, completed: !!company?.contact_email, label: "Add a contact email" },
    { id: 3, completed: !!company?.logo_url, label: "Upload your logo" },
    {
      id: 4,
      completed: !!company?.industry && !!company?.website_url,
      label: "Add your website & industry",
    },
    {
      id: 5,
      completed: !!company?.subscription_status,
      label: "Choose a plan",
      href: "billing",
    },
  ];
  const completedTasks = setupTasks.filter((t) => t.completed).length;
  const progressPercentage = (completedTasks / setupTasks.length) * 100;

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <Skeleton className="h-44 rounded-[2rem]" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-36 rounded-3xl" />
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <Skeleton className="h-80 rounded-3xl lg:col-span-2" />
          <Skeleton className="h-80 rounded-3xl" />
        </div>
      </div>
    );
  }

  const fg = onColor(brand.primary);

  return (
    <div className="max-w-6xl mx-auto space-y-6 dash-enter">
      {/* Hero: greeting + share link */}
      <section
        className="relative overflow-hidden rounded-[2rem] p-6 sm:p-8 shadow-[0_20px_40px_-20px_rgba(15,23,42,0.35)]"
        style={{
          background: `linear-gradient(135deg, ${brand.primary} 0%, ${tint(
            brand.primary,
            0.85
          )} 45%, ${brand.secondary} 130%)`,
          color: fg,
        }}
      >
        {/* playful shapes */}
        <div
          aria-hidden
          className="absolute -right-10 -top-16 h-56 w-56 rounded-full opacity-20"
          style={{ background: fg }}
        />
        <div
          aria-hidden
          className="absolute right-24 -bottom-20 h-40 w-40 rounded-[2.5rem] rotate-12 opacity-10"
          style={{ background: fg }}
        />

        <div className="relative">
          <p className="text-sm font-semibold opacity-80">{greeting()} 👋</p>
          <h1 className="dash-display mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight">
            {company?.name || "Welcome"}
          </h1>
          <p className="mt-2 max-w-xl opacity-85">
            {setupComplete
              ? "Share your portal link and watch the career matches roll in."
              : "You're almost there! Finish a few steps to unlock your student portal."}
          </p>

          {/* Share link */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center">
            <div
              className="flex-1 min-w-0 flex items-center gap-2 rounded-2xl px-4 h-12 backdrop-blur"
              style={{ background: tint("#ffffff", 0.18), color: fg }}
            >
              {setupComplete ? (
                <Link2 className="h-4 w-4 shrink-0 opacity-80" />
              ) : (
                <Lock className="h-4 w-4 shrink-0 opacity-80" />
              )}
              <span className="truncate text-sm font-medium">
                {setupComplete
                  ? `${window.location.host}/c/${company?.slug}/assessment`
                  : "Your portal link unlocks after setup"}
              </span>
            </div>
            <div className="flex gap-2">
              <Button
                variant="white"
                onClick={handleCopyLink}
                disabled={!setupComplete}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied!" : "Copy link"}
              </Button>
              <Button
                variant="white"
                onClick={generateQRCode}
                disabled={!setupComplete}
                aria-label="Show QR code"
              >
                <QrCode className="h-4 w-4" />
                <span className="hidden sm:inline">QR code</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Setup checklist (only while incomplete) */}
      {!setupComplete && (
        <Card className="p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex items-center gap-4 md:w-72 shrink-0">
              <div
                className="relative h-20 w-20 rounded-full grid place-items-center"
                style={{
                  background: `conic-gradient(${brand.primary} ${progressPercentage}%, ${tint(
                    brand.primary,
                    0.12
                  )} 0)`,
                }}
              >
                <div className="h-14 w-14 rounded-full bg-white grid place-items-center">
                  <span className="dash-display font-extrabold text-slate-900">
                    {completedTasks}/{setupTasks.length}
                  </span>
                </div>
              </div>
              <div>
                <p className="dash-display font-bold text-slate-900">
                  Finish setting up
                </p>
                <p className="text-sm text-slate-500">
                  A few quick steps to go live 🚀
                </p>
              </div>
            </div>

            <ul className="flex-1 grid sm:grid-cols-2 gap-2">
              {setupTasks.map((task) => (
                <li key={task.id}>
                  <Link
                    href={`/dashboard/${company?.slug}/${task.href ?? "settings"}`}
                    className={`flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-sm transition-colors ${
                      task.completed
                        ? "text-slate-400 pointer-events-none"
                        : "text-slate-700 font-medium hover:bg-slate-50"
                    }`}
                  >
                    {task.completed ? (
                      <CircleCheck className="h-5 w-5 text-emerald-500 shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-300 shrink-0" />
                    )}
                    <span className={task.completed ? "line-through" : ""}>
                      {task.label}
                    </span>
                    {!task.completed && (
                      <ArrowRight className="ml-auto h-4 w-4 text-slate-400" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Students"
          value={setupComplete ? stats.totalStudents : 0}
          icon={GraduationCap}
          tone="sky"
          muted={!setupComplete}
        />
        <StatCard
          label="Assessments done"
          value={setupComplete ? stats.totalAssessments : 0}
          icon={ClipboardCheck}
          tone="mint"
          muted={!setupComplete}
        />
        <StatCard
          label="Avg match score"
          value={setupComplete ? `${stats.avgMatchScore}%` : "0%"}
          icon={Target}
          tone="sun"
          muted={!setupComplete}
        />
        <StatCard
          label="Your plan"
          value={
            <span className="text-xl leading-tight block truncate">
              {company?.subscription_plan || "Free trial"}
            </span>
          }
          hint={
            company?.subscription_status === "active" ? "Active" : undefined
          }
          icon={Crown}
          tone="lilac"
        />
      </div>

      {/* Activity + quick actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <SectionTitle
            title="Recent activity"
            subtitle="Latest completed assessments"
            action={
              setupComplete &&
              recentActivities.length > 0 && (
                <Link
                  href={`/dashboard/${company?.slug}/students`}
                  className="text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
                  style={{ color: brand.primary }}
                >
                  See all <ArrowRight className="h-4 w-4" />
                </Link>
              )
            }
          />

          {!setupComplete ? (
            <EmptyState
              emoji="🔒"
              title="Nothing to show yet"
              body="Complete your company setup to start collecting assessments."
            />
          ) : recentActivities.length === 0 ? (
            <EmptyState
              emoji="🎯"
              title="No assessments yet"
              body="Share your portal link with students. Their results will pop up here."
              action={
                <Button onClick={handleCopyLink}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied!" : "Copy portal link"}
                </Button>
              }
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentActivities.map((a, i) => {
                const who = a.name || a.email || "Anonymous";
                return (
                  <li key={i} className="flex items-center gap-4 py-3.5">
                    <div
                      className="h-11 w-11 shrink-0 rounded-2xl grid place-items-center text-sm font-bold"
                      style={{
                        background: tint(brand.primary, 0.12),
                        color: brand.primary,
                      }}
                    >
                      {initials(who)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900 truncate">
                        {who}
                      </p>
                      <p className="text-sm text-slate-500 truncate">
                        Matched as{" "}
                        <span className="font-medium text-slate-700">
                          {a.recommended_role}
                        </span>
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <Pill tone={scoreTone(a.match_score)}>
                        {a.match_score}% match
                      </Pill>
                      <p className="mt-1 text-xs text-slate-400">
                        {formatDate(a.completed_at)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <SectionTitle title="Quick actions" />
          <div className="space-y-2">
            {[
              {
                label: "Invite with a QR code",
                sub: "Print it or pop it on a slide",
                icon: QrCode,
                tone: "peach" as Tone,
                onClick: generateQRCode,
                disabled: !setupComplete,
              },
              {
                label: "View students",
                sub: "Results and career matches",
                icon: Users,
                tone: "sky" as Tone,
                href: `/dashboard/${company?.slug}/students`,
              },
              {
                label: "Company profile",
                sub: "Logo, colours, contact info",
                icon: Building2,
                tone: "lilac" as Tone,
                href: `/dashboard/${company?.slug}/settings`,
              },
              {
                label: "Plan & billing",
                sub: "Invoices and payment",
                icon: CreditCard,
                tone: "mint" as Tone,
                href: `/dashboard/${company?.slug}/billing`,
              },
            ].map((a) => {
              const inner = (
                <>
                  <IconBlob icon={a.icon} tone={a.tone} size="sm" />
                  <div className="min-w-0 flex-1 text-left">
                    <p className="text-sm font-semibold text-slate-900">
                      {a.label}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{a.sub}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-slate-500" />
                </>
              );
              const cls =
                "group w-full flex items-center gap-3 rounded-2xl p-2.5 hover:bg-slate-50 transition-colors disabled:opacity-40 disabled:pointer-events-none";
              return a.href ? (
                <Link key={a.label} href={a.href} className={cls}>
                  {inner}
                </Link>
              ) : (
                <button
                  key={a.label}
                  onClick={a.onClick}
                  disabled={a.disabled}
                  className={cls}
                >
                  {inner}
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setShowQRModal(false)}
          />
          <div className="relative w-full max-w-sm rounded-[2rem] bg-white p-6 shadow-2xl animate-[dash-pop_0.3s_ease-out]">
            <button
              onClick={() => setShowQRModal(false)}
              className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center">
              <p className="text-3xl">📱</p>
              <h3 className="dash-display mt-2 text-xl font-bold text-slate-900">
                Scan to start
              </h3>
              <p className="text-sm text-slate-500">
                Students scan this to open your assessment
              </p>

              {qrCodeUrl && (
                <div
                  className="mx-auto mt-5 w-fit rounded-3xl p-3"
                  style={{ background: tint(brand.primary, 0.1) }}
                >
                  <img
                    src={qrCodeUrl}
                    alt="Student portal QR code"
                    className="h-56 w-56 rounded-2xl"
                  />
                </div>
              )}

              <p className="mt-4 rounded-2xl bg-slate-50 px-3 py-2 text-xs font-mono text-slate-500 break-all">
                {company && portalLink()}
              </p>
            </div>

            <div className="mt-5 flex gap-2">
              <Button className="flex-1" onClick={downloadQRCode}>
                <Download className="h-4 w-4" /> Download
              </Button>
              <Button variant="ghost" onClick={() => setShowQRModal(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyDashboard;
