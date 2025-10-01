"use client";

import { createAdminClient } from "@/utils/supabaseAdmin";
import { useParams, useRouter } from "next/navigation";

import { use, useEffect, useState } from "react";
import {
  FaExclamationTriangle,
  FaCheck,
  FaSearch,
  FaBell,
  FaCopy,
  FaQrcode,
  FaUserPlus,
  FaUsers,
  FaCrown,
  FaUserGraduate,
  FaClipboardCheck,
  FaChartLine,
  FaClipboardList,
} from "react-icons/fa";

const CompanyDashboard = () => {
  const router = useRouter();
  const [company, setCompany] = useState<any>(null);
  const [setupComplete, setSetupComplete] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAssessments: 0,
    avgMatchScore: 0,
  });
  const params = useParams();

  const companyId = params?.id as string; // this comes from /admin/[id]// Replace with actual company ID logic
  const supabase = createAdminClient();
  // fetch company + stats
  useEffect(() => {
    const fetchData = async () => {
      const { data: companyData, error: companyError } = await supabase
        .from("companies")
        .select("*")
        .eq("slug", companyId)
        .single();

      if (companyError) {
        console.error("Error fetching company:", companyError);
        return;
      }
      setCompany(companyData);

      // check setup completion
      const tasks = [
        !!companyData, // account exists
        !!companyData.contact_email, // admin profile set,
        !!companyData.logo_url,
        !!companyData.industry && !!companyData.website_url,
        !!companyData.subscription_plan,
      ];

      // console.log(companyData, tasks);
      setSetupComplete(tasks.every(Boolean));
      // total students
      const { count: studentCount } = await supabase
        .from("user")
        .select("*", { count: "exact", head: true })
        .eq("company_id", companyId);

      // total assessments
      const { count: assessmentCount } = await supabase
        .from("assessments")
        .select("*", { count: "exact", head: true })
        .eq("company_id", companyId)
        .not("completed_at", "is", null);

      // avg match score
      const { data: scores } = await supabase
        .from("assessments")
        .select("match_score")
        .eq("company_id", companyId)
        .not("completed_at", "is", null);

      const avgScore =
        scores && scores.length > 0
          ? Math.round(
              scores.reduce((sum, r) => sum + r.match_score, 0) / scores.length
            )
          : 0;

      setStats({
        totalStudents: studentCount || 0,
        totalAssessments: assessmentCount || 0,
        avgMatchScore: avgScore,
      });
    };

    fetchData();
  }, [companyId]);

  const handleCopyLink = () => {
    if (!company) return;
    const link = `https://cybershield.app/c/${company.slug}`;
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
      completed: !!company?.subscription_plan,
      label: "Choose subscription plan",
    },
  ];

  const completeSetup = () => {
    router.push(`/admin/${company.slug}/settings`);
  };
  const completedTasks = setupTasks.filter((task) => task.completed).length;
  const progressPercentage = (completedTasks / setupTasks.length) * 100;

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
          <div className="flex items-center mt-4 md:mt-0">
            <div className="mr-4 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                placeholder="Search..."
              />
            </div>
            <button className="p-2 bg-white rounded-lg border border-gray-300">
              <FaBell className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Setup Progress Card */}
        {!setupComplete && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              Setup Progress
            </h2>
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>{progressPercentage}% complete</span>
                <span>
                  {completedTasks} of {setupTasks.length} tasks completed
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-800 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
            <div className="space-y-2">
              {setupTasks.map((task) => (
                <div key={task.id} className="flex items-center">
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 rounded-full mr-2 ${
                      task.completed
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {task.completed ? (
                      <FaCheck className="text-xs" />
                    ) : (
                      <span className="text-xs">-</span>
                    )}
                  </span>
                  <span className="text-gray-700">{task.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Portal Link Card */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Your Student Portal
          </h2>
          <p className="text-gray-600 mb-4">
            Share this link with students to start assessments
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1 bg-gray-50 p-3 rounded-lg border border-gray-200">
              <span className="text-gray-500">cybershield.app/c/</span>
              <span className="font-medium">{company?.slug || "company"}</span>
            </div>
            <button
              onClick={handleCopyLink}
              className="px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors flex items-center"
            >
              <FaCopy className="mr-2" />
              {copied ? "Copied!" : "Copy Link"}
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center">
              <FaQrcode className="mr-2" /> QR Code
            </button>
          </div>
          {!setupComplete && (
            <p className="text-sm text-gray-500 mt-2">
              <FaExclamationTriangle className="inline mr-1" />
              Complete setup to activate your company portal
            </p>
          )}
        </div>

        {/* Quick Actions & KPI Cards (UNCHANGED layout, values updated) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button
                className={`w-full text-left p-3 rounded-lg border border-gray-200 transition-colors flex items-center ${
                  setupComplete
                    ? "hover:bg-gray-50"
                    : "text-gray-400 cursor-not-allowed"
                }`}
                disabled={!setupComplete}
              >
                <FaUserPlus className="mr-3 text-gray-400" />
                <span>Invite Students</span>
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors flex items-center">
                <FaUsers className="mr-3 text-gray-400" />
                <span>Manage Team</span>
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors flex items-center">
                <FaCrown className="mr-3 text-gray-400" />
                <span>Upgrade Plan</span>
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

        {/* Recent Activity (UNCHANGED) */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Recent Activity
          </h3>
          {setupComplete ? (
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="p-2 bg-blue-100 rounded-lg mr-4">
                  <FaClipboardCheck className="text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">
                    Sarah Johnson completed Security Assessment
                  </p>
                  <p className="text-sm text-gray-600">
                    Today at 2:43 PM • Score: 94%
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="p-2 bg-green-100 rounded-lg mr-4">
                  <FaUserPlus className="text-green-600" />
                </div>
                <div>
                  <p className="font-medium">
                    New student registered: Michael Chen
                  </p>
                  <p className="text-sm text-gray-600">Today at 1:15 PM</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10">
              <FaClipboardList className="text-4xl text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">
                No assessments yet. Once students start completing assessments,
                you'll see them here.
              </p>
            </div>
          )}
        </div>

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
