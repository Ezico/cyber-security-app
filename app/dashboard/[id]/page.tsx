"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import { createAdminClient } from "@/utils/supabaseAdmin";

import {
  FaCopy,
  FaQrcode,
  FaExclamationTriangle,
  FaUserPlus,
  FaUsers,
  FaCrown,
  FaUserGraduate,
  FaClipboardCheck,
  FaChartLine,
  FaClipboardList,
  FaCheck,
  FaTimes,
  FaDownload,
} from "react-icons/fa";
import QRCode from "qrcode";
import Link from "next/link";

const CompanyDashboard = () => {
  const router = useRouter();
  const [company, setCompany] = useState<any>(null);
  const [setupComplete, setSetupComplete] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showModal, setShowModal] = useState(false);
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
  const qrCodeRef = useRef<HTMLDivElement>(null);

  const companyId = params?.id as string;
  const supabase = createAdminClient();

  // Generate QR code
  const generateQRCode = async () => {
    if (!company) return;

    const link = `${window.location.origin}/c/${company.slug}/assessment`;

    try {
      const url = await QRCode.toDataURL(link, {
        width: 300,
        margin: 2,
        color: {
          dark: "#1e3a8a",
          light: "#ffffff",
        },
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
    link.download = `https://www.cybercareerpaths.co/${company.slug}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return `Today at ${date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })}`;
    } else if (diffDays === 1) {
      return `Yesterday at ${date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })}`;
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    }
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

        // --- Use assessments for stats ---
        // Total Students (distinct emails per company)
        const { data: studentRows, error: studentError } = await supabase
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

        // Fetch recent activities (last 5 completed assessments)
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
    const link = `${window.location.origin}/c/${company.slug}/assessment`;
    navigator.clipboard
      .writeText(link)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  // Skeleton Loader Component
  const CompanyDashboardSkeleton = () => {
    return (
      <>
        <div className="min-h-screen bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Setup Alert Banner Skeleton */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 animate-pulse">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="h-5 w-5 bg-yellow-300 rounded"></div>
                </div>
                <div className="ml-3 flex-1">
                  <div className="h-4 bg-yellow-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-yellow-200 rounded w-1/2"></div>
                  <div className="mt-2">
                    <div className="h-8 bg-yellow-300 rounded w-32"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Header Skeleton */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
              <div className="flex-1">
                <div className="h-8 bg-gray-300 rounded w-64 mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-96"></div>
              </div>
              <div className="flex items-center mt-4 md:mt-0">
                <div className="mr-4 relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <div className="h-4 w-4 bg-gray-400 rounded"></div>
                  </div>
                  <div className="pl-10 pr-4 py-2 bg-gray-200 rounded-lg w-64"></div>
                </div>
                <div className="p-2 bg-gray-200 rounded-lg w-10 h-10"></div>
              </div>
            </div>

            {/* Setup Progress Card Skeleton */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6 animate-pulse">
              <div className="h-6 bg-gray-300 rounded w-48 mb-4"></div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <div className="h-4 bg-gray-300 rounded w-24"></div>
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-gray-300 h-2.5 rounded-full w-3/4"></div>
                </div>
              </div>
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((task) => (
                  <div key={task} className="flex items-center">
                    <div className="w-5 h-5 bg-gray-300 rounded-full mr-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-48"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Portal Link Card Skeleton */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6 animate-pulse">
              <div className="h-6 bg-gray-300 rounded w-48 mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-64 mb-4"></div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex-1 bg-gray-200 p-3 rounded-lg border border-gray-300">
                  <div className="h-4 bg-gray-300 rounded"></div>
                </div>
                <div className="h-10 bg-gray-300 rounded-lg w-32"></div>
                <div className="h-10 bg-gray-300 rounded-lg w-32"></div>
              </div>
            </div>

            {/* Quick Actions & KPI Cards Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Quick Actions Skeleton */}
              <div className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                <div className="h-6 bg-gray-300 rounded w-32 mb-4"></div>
                <div className="space-y-3">
                  {[1, 2, 3].map((action) => (
                    <div
                      key={action}
                      className="w-full p-3 rounded-lg border border-gray-200"
                    >
                      <div className="flex items-center">
                        <div className="w-5 h-5 bg-gray-300 rounded mr-3"></div>
                        <div className="h-4 bg-gray-300 rounded w-24"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* KPI Cards Skeleton */}
              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((card) => (
                  <div
                    key={card}
                    className="bg-white rounded-xl shadow-md p-6 animate-pulse"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="h-4 bg-gray-300 rounded w-24 mb-2"></div>
                        <div className="h-8 bg-gray-300 rounded w-16 mb-2"></div>
                        <div className="h-3 bg-gray-300 rounded w-32"></div>
                      </div>
                      <div className="p-3 rounded-lg bg-gray-200 w-12 h-12"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity Skeleton */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8 animate-pulse">
              <div className="h-6 bg-gray-300 rounded w-32 mb-4"></div>
              <div className="space-y-4">
                {[1, 2].map((activity) => (
                  <div key={activity} className="flex items-start">
                    <div className="p-2 bg-gray-200 rounded-lg mr-4 w-8 h-8"></div>
                    <div className="flex-1">
                      <div className="h-5 bg-gray-300 rounded w-48 mb-1"></div>
                      <div className="h-3 bg-gray-300 rounded w-32"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

  const setupTasks = [
    { id: 1, completed: true, label: "Create company account" },
    { id: 2, completed: !!company?.contact_email, label: "Set admin profile" },
    { id: 3, completed: !!company?.logo_url, label: "Upload company logo" },
    {
      id: 4,
      completed: !!company?.industry && !!company?.website_url,
      label: "Set website & industry",
    },
    {
      id: 5,
      completed: !!company?.subscription_status,
      label: "Choose subscription plan",
    },
  ];

  const navigateToSettings = () => {
    router.push(`/dashboard/${company?.slug}/settings`);
  };

  const completeSetup = () => {
    router.push(`/dashboard/${company.slug}/settings`);
  };
  const completedTasks = setupTasks.filter((task) => task.completed).length;
  const progressPercentage = (completedTasks / setupTasks.length) * 100;

  // Show skeleton while loading
  if (loading) {
    return <CompanyDashboardSkeleton />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Setup Alert Banner */}
        {!setupComplete && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <FaExclamationTriangle className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <span className="font-medium">
                    Your company profile is not fully set up.
                  </span>{" "}
                  Complete your setup to unlock analytics and invite students.
                </p>
                <div className="mt-2">
                  <button
                    onClick={() => completeSetup()}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1.5 rounded text-sm font-medium"
                  >
                    Complete Setup
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome, {company?.name || "Company"}
            </h1>
            <p className="text-gray-600">
              Manage your company profile and track assessment progress
            </p>
          </div>
        </div>

        {/* Portal Link Card */}
        <div
          className={`rounded-xl shadow-md p-6 mb-6 transition-all ${
            setupComplete ? "bg-white" : "bg-gray-100"
          }`}
        >
          <h2
            className={`text-lg font-medium mb-4 ${
              setupComplete ? "text-gray-900" : "text-gray-500"
            }`}
          >
            Your Student Portal
          </h2>
          <p
            className={`mb-4 ${
              setupComplete ? "text-gray-600" : "text-gray-500"
            }`}
          >
            {setupComplete
              ? "Share this link with students to start assessments"
              : "Complete setup to activate your student portal"}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div
              className={`flex-1 p-3 rounded-lg border ${
                setupComplete
                  ? "bg-gray-50 border-gray-200 overflow-hidden"
                  : "bg-gray-200 border-gray-300 overflow-hidden"
              }`}
            >
              {setupComplete ? (
                // Show real URL when setup is complete
                <>
                  <span className="text-gray-500">
                    {`${window.location.origin}/c/`}
                  </span>
                  <span className="font-medium">
                    {company?.slug || "company"}/assessment
                  </span>
                </>
              ) : (
                // Show asterisks when setup is incomplete
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">
                    {`${window.location.origin}/c/`}
                  </span>
                  <span className="font-mono text-gray-400 tracking-wider">
                    ********************
                  </span>
                </div>
              )}
            </div>

            {/* Copy Button */}
            <button
              onClick={setupComplete ? handleCopyLink : undefined}
              disabled={!setupComplete}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center ${
                setupComplete
                  ? "bg-blue-800 text-white hover:bg-blue-900 cursor-pointer"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              <FaCopy className="mr-2" />
              {setupComplete ? (copied ? "Copied!" : "Copy Link") : "Copy Link"}
            </button>

            {/* QR Code Button */}
            <button
              onClick={setupComplete ? generateQRCode : undefined}
              disabled={!setupComplete}
              className={`px-4 py-2 border rounded-lg transition-colors flex items-center ${
                setupComplete
                  ? "border-gray-300 text-gray-700 hover:bg-gray-50 cursor-pointer"
                  : "border-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              <FaQrcode className="mr-2" />
              QR Code
            </button>
          </div>

          {/* Setup Progress Indicator - Only show when incomplete */}
          {!setupComplete && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Setup Progress
                </span>
                <span className="text-sm text-gray-500">
                  {completedTasks}/{setupTasks.length} completed
                </span>
              </div>
              <div className="w-full bg-gray-300 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>

              {/* Incomplete Tasks List */}
              <div className="mt-3 space-y-2">
                <p className="text-xs text-gray-600 font-medium">
                  Complete these tasks to activate your portal:
                </p>
                {setupTasks
                  .filter((task) => !task.completed)
                  .map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center text-sm text-gray-500"
                    >
                      <div className="w-2 h-2 bg-gray-400 rounded-full mr-2"></div>
                      {task.label}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions & KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button
                onClick={setupComplete ? generateQRCode : undefined}
                disabled={!setupComplete}
                className={`w-full text-left p-3 rounded-lg border border-gray-200 transition-colors flex items-center ${
                  setupComplete
                    ? "hover:bg-gray-50"
                    : "text-gray-400 cursor-not-allowed"
                }`}
              >
                <FaUserPlus className="mr-3 text-gray-400" />
                <span>Invite Students</span>
              </button>

              <button
                onClick={() => navigateToSettings()}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors flex items-center"
              >
                <FaUsers className="mr-3 text-gray-400" />
                <span>Manage Company</span>
              </button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Students */}
            <div
              className={`bg-white rounded-xl shadow-md p-6 transition-all ${
                setupComplete ? "" : "opacity-60 grayscale"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Students
                  </p>
                  <h2 className="text-3xl font-bold text-gray-900 mt-1">
                    {setupComplete ? stats.totalStudents : "0"}
                  </h2>
                </div>
                <div className="p-3 rounded-lg bg-blue-100">
                  <FaUserGraduate className="text-blue-600 text-2xl" />
                </div>
              </div>
            </div>

            {/* Assessments */}
            <div
              className={`bg-white rounded-xl shadow-md p-6 transition-all ${
                setupComplete ? "" : "opacity-60 grayscale"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Assessments Completed
                  </p>
                  <h2 className="text-3xl font-bold text-gray-900 mt-1">
                    {setupComplete ? stats.totalAssessments : "0"}
                  </h2>
                </div>
                <div className="p-3 rounded-lg bg-green-100">
                  <FaClipboardCheck className="text-green-600 text-2xl" />
                </div>
              </div>
            </div>

            {/* Subscription Plan */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Subscription Plan
                  </p>
                  <h2 className="text-xl font-bold text-gray-900 mt-1">
                    {company?.subscription_plan || "Trial"}
                  </h2>
                </div>
                <div className="p-3 rounded-lg bg-purple-100">
                  <FaCrown className="text-purple-600 text-2xl" />
                </div>
              </div>
            </div>

            {/* Avg Score */}
            <div
              className={`bg-white rounded-xl shadow-md p-6 transition-all ${
                setupComplete ? "" : "opacity-60 grayscale"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Avg Match Score
                  </p>
                  <h2 className="text-3xl font-bold text-gray-900 mt-1">
                    {setupComplete ? `${stats.avgMatchScore}%` : "0%"}
                  </h2>
                </div>
                <div className="p-3 rounded-lg bg-yellow-100">
                  <FaChartLine className="text-yellow-600 text-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Recent Activity
          </h3>
          {setupComplete ? (
            recentActivities.length > 0 ? (
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start">
                    <div className="p-2 bg-blue-100 rounded-lg mr-4">
                      <FaClipboardCheck className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">
                        {activity.name || activity.email} completed assessment
                      </p>
                      <p className="text-sm text-gray-600">
                        {formatDate(activity.completed_at)} • Score:{" "}
                        {activity.match_score}% • Role:{" "}
                        {activity.recommended_role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <FaClipboardList className="text-4xl text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">
                  No assessments completed yet. Share your portal link with
                  students to get started.
                </p>
              </div>
            )
          ) : (
            <div className="text-center py-10">
              <FaClipboardList className="text-4xl text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">
                Complete your company setup to view assessment activities and
                analytics.
              </p>
            </div>
          )}
        </div>

        {/* QR Code Modal */}
        {showQRModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Student Portal QR Code
                </h3>
                <button
                  onClick={() => setShowQRModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes className="h-5 w-5" />
                </button>
              </div>

              <div className="text-center mb-4">
                <p className="text-sm text-gray-600 mb-4">
                  Scan this QR code to access the student portal
                </p>

                {qrCodeUrl && (
                  <div className="flex justify-center mb-4">
                    <img
                      src={qrCodeUrl}
                      alt="Student Portal QR Code"
                      className="border border-gray-200 rounded-lg"
                    />
                  </div>
                )}

                <div className="bg-gray-50 p-3 rounded-lg mb-4">
                  <p className="text-sm font-mono text-gray-600 break-all">
                    {window.location.origin}/c/{company?.slug}/assessment
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={downloadQRCode}
                  className="flex-1 px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors flex items-center justify-center"
                >
                  <FaDownload className="mr-2" />
                  Download QR
                </button>
                <button
                  onClick={() => setShowQRModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Setup Complete Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                  <FaCheck className="text-green-600 text-xl" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mt-4">
                  Setup Complete!
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  Your company profile is now fully set up. You can now access
                  all features.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-blue-800 text-white font-medium rounded-lg hover:bg-blue-900 transition-colors w-full"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDashboard;
