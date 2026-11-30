"use client";
import React, { useEffect, useState } from "react";
import { createAdminClient } from "@/utils/supabaseAdmin";

import {
  FaSave,
  FaUpload,
  FaUser,
  FaCreditCard,
  FaBuilding,
  FaShieldAlt,
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaEye,
  FaExclamationTriangle,
} from "react-icons/fa";
import { useParams, useRouter } from "next/navigation";
import CompanySettingsSkeleton from "@/components/CompanySettingsSkeleton";
import CompanyNotFoundState from "@/components/CompanyNotFoundState ";
import Link from "next/link";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const CompanySettings = () => {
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
    return <CompanySettingsSkeleton />;
  }

  if (!profile) {
    return (
      <>
        <CompanySettingsSkeleton />
        <CompanyNotFoundState
          type="page"
          companyId={profile}
          onAction={(action) => {}}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Company Settings</h1>
          <p className="text-gray-600">
            Manage your company profile, team, and subscription
          </p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Profile Completion
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(profileCompletion())}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${profileCompletion()}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Complete your profile to unlock all features
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-md mb-6">
          <div className="flex overflow-x-auto border-b">
            {[
              { id: "profile", label: "Company Profile", icon: FaBuilding },
              { id: "team", label: "Admin Management", icon: FaUser },
              { id: "subscription", label: "Subscription", icon: FaCreditCard },
              { id: "security", label: "Security", icon: FaShieldAlt },
            ].map((tab) => {
              const IconComponent = tab.icon || FaBuilding;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-blue-800 text-blue-800"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <IconComponent className="mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Company Information */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Company Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Company Name
                        </label>
                        <input
                          disabled
                          type="text"
                          value={profile.name}
                          onChange={(e) =>
                            handleProfileChange("name", e.target.value)
                          }
                          className=" w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          URL Slug
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-500 text-sm">
                            https://www.cybercareerpaths.co/c/
                          </span>
                          <input
                            type="text"
                            value={profile.slug}
                            readOnly
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-r-lg bg-gray-50 text-gray-500"
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          This is your unique company identifier
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Website
                        </label>
                        <input
                          type="url"
                          value={profile.website}
                          onChange={(e) =>
                            handleProfileChange("website", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Industry
                        </label>
                        <select
                          value={profile.industry}
                          onChange={(e) =>
                            handleProfileChange("industry", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                        >
                          <option value="Technology">Technology</option>
                          <option value="Finance">Finance</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="Education">Education</option>
                          <option value="Government">Government</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Branding & Contact */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Branding & Contact
                    </h3>
                    <div className="space-y-4">
                      {/* Logo Upload */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Company Logo
                        </label>
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-lg bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center">
                            {profile.logo ? (
                              <img
                                src={profile.logo}
                                alt="Company Logo"
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <span className="text-gray-400 text-2xl font-bold">
                                {profile.name.charAt(0)}
                              </span>
                            )}
                          </div>
                          <div>
                            <label
                              className={`px-4 py-2 rounded-lg cursor-pointer transition-colors 
  ${
    uploading
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-blue-800 hover:bg-blue-900 text-white"
  }`}
                            >
                              <FaUpload className="inline mr-2" />
                              {uploading ? "Uploading..." : "Upload Logo"}
                              <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={handleLogoUpload}
                                disabled={uploading}
                              />
                            </label>

                            {message && (
                              <div className="mb-4 p-3 rounded-lg bg-green-100 text-green-800 text-sm font-medium">
                                {message}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Brand Colors */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Primary Color
                          </label>
                          <div className="flex items-center space-x-2">
                            <div
                              className="w-15 h-8 rounded border border-gray-300"
                              style={{
                                width: "8px",
                                borderWidth: "10px",
                                borderColor: profile.primaryColor,
                              }}
                            ></div>
                            <input
                              type="text"
                              value={profile.primaryColor}
                              onChange={(e) =>
                                handleProfileChange(
                                  "primaryColor",
                                  e.target.value
                                )
                              }
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Secondary Color
                          </label>
                          <div className="flex items-center space-x-2">
                            <div
                              className="w-8 h-8 rounded border border-gray-300"
                              style={{
                                borderColor: profile.secondaryColor,
                                borderWidth: "10px",
                              }}
                            ></div>
                            <input
                              type="text"
                              value={profile.secondaryColor}
                              onChange={(e) =>
                                handleProfileChange(
                                  "secondaryColor",
                                  e.target.value
                                )
                              }
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Contact Information */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Contact Email
                        </label>
                        <input
                          type="email"
                          value={profile.contactEmail}
                          onChange={(e) =>
                            handleProfileChange("contactEmail", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Contact Phone
                        </label>
                        <input
                          type="tel"
                          value={profile.contactPhone}
                          onChange={(e) =>
                            handleProfileChange("contactPhone", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Schedule a Call Section */}
                <div className="border-t pt-6 mt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    <FaCalendarAlt className="inline mr-2 text-blue-800" />
                    Schedule a Call Feature
                  </h3>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-blue-800">
                      Add a scheduling link to allow candidates to book calls
                      with your team directly from their assessment results
                      page.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Scheduling Link
                      </label>
                      <div className="space-y-2">
                        <input
                          type="url"
                          value={profile.schedulingLink}
                          onChange={(e) =>
                            handleProfileChange(
                              "schedulingLink",
                              e.target.value
                            )
                          }
                          placeholder="https://calendly.com/your-company/30min"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={testSchedulingLink}
                            disabled={!profile.schedulingLink}
                            className={`px-3 py-1 text-sm rounded flex items-center ${
                              profile.schedulingLink
                                ? "bg-green-100 text-green-800 hover:bg-green-200"
                                : "bg-gray-100 text-gray-400 cursor-not-allowed"
                            }`}
                          >
                            <FaExternalLinkAlt className="mr-1" />
                            Test Link
                          </button>
                          <button
                            onClick={() =>
                              setShowSchedulingPreview(!showSchedulingPreview)
                            }
                            className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded hover:bg-blue-200 flex items-center"
                          >
                            <FaEye className="mr-1" />
                            Preview
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Supported: Calendly, Acuity, Google Calendar, Microsoft
                        Bookings, etc.
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Call Description
                      </label>
                      <textarea
                        value={profile.schedulingDescription}
                        onChange={(e) =>
                          handleProfileChange(
                            "schedulingDescription",
                            e.target.value
                          )
                        }
                        placeholder="Describe what candidates can expect from this call..."
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        This text will appear next to the scheduling button on
                        the assessment page.
                      </p>
                    </div>
                  </div>

                  {/* Preview */}
                  {showSchedulingPreview && (
                    <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-3">
                        Preview on Assessment Page:
                      </h4>
                      <div className="bg-white p-4 rounded border">
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <FaCalendarAlt className="text-blue-800" />
                          </div>
                          <div className="flex-1">
                            <h5 className="font-medium text-gray-900">
                              Schedule a Call
                            </h5>
                            <p className="text-sm text-gray-600 mb-3">
                              {profile.schedulingDescription ||
                                "Schedule a call with our team to discuss your assessment results and career opportunities."}
                            </p>
                            {profile.schedulingLink ? (
                              <a
                                href={profile.schedulingLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors"
                              >
                                <FaCalendarAlt className="mr-2" />
                                Book a Call
                              </a>
                            ) : (
                              <button
                                disabled
                                className="inline-flex items-center px-4 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed"
                              >
                                <FaCalendarAlt className="mr-2" />
                                Book a Call
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end pt-4 border-t">
                  <button
                    onClick={handleSaveProfile}
                    disabled={saving}
                    className={`px-6 py-2 rounded-lg flex items-center transition-colors 
    ${
      saving
        ? "bg-gray-400 cursor-not-allowed text-white"
        : "bg-blue-800 text-white hover:bg-blue-900"
    }`}
                  >
                    <FaSave className="mr-2" />
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                  {message && <p className="text-sm mt-2">{message}</p>}
                </div>
              </div>
            )}

            {/* Team Management Tab */}
            {activeTab === "team" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Admin Contact
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">
                      Primary administrator for this company
                    </p>
                    <div className="mt-2">
                      <span className="font-medium">
                        {profile.contactEmail}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Subscription Tab */}
            {activeTab === "subscription" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Current Plan */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Current Plan
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xl font-bold text-gray-900">
                          {profile?.subscription_plan || "Not Subscribed"}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            profile?.subscription_status === "Active"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {profile?.subscription_status || "Inactive"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Next Bill: {profile?.next_bill}
                      </p>
                      <Link href={`/dashboard/${slug}/billing`}>
                        <button className="mt-4 w-full bg-blue-800 text-white py-2 rounded-lg hover:bg-blue-900 transition-colors">
                          {profile?.stripe_subscription_id
                            ? "Manage Subecription"
                            : "Subscribe Now"}
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Security Settings
                  </h3>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex items-start">
                      <FaShieldAlt className="text-blue-600 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium text-blue-800 mb-1">
                          Account Security
                        </h4>
                        <p className="text-sm text-blue-700">
                          Manage your company's security settings and account
                          access.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="border-t pt-6 mt-6">
                  <h3 className="text-lg font-medium text-red-700 mb-4 flex items-center">
                    <FaExclamationTriangle className="mr-2" />
                    Danger Zone
                  </h3>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex-1 mb-4 md:mb-0">
                        <p className="font-medium text-red-800 text-lg">
                          Delete Company Account
                        </p>
                        <p className="text-sm text-red-600 mt-1">
                          Once you delete your company account, there is no
                          going back. This action will:
                        </p>
                        <ul className="text-sm text-red-600 mt-2 list-disc list-inside space-y-1">
                          <li>Permanently delete all company data</li>
                          <li>Remove all assessment records</li>
                          <li>Delete all student information</li>
                          <li>Cancel any active subscriptions</li>
                          <li>Sign you out immediately</li>
                        </ul>
                      </div>
                      <button
                        onClick={() => setShowDeleteModal(true)}
                        className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium whitespace-nowrap"
                      >
                        Delete Company
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                <FaExclamationTriangle className="text-red-600 text-lg" />
              </div>
              <h3 className="text-lg font-medium text-red-700">
                Delete Company Account
              </h3>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-red-700 font-medium mb-2">
                This action cannot be undone!
              </p>
              <p className="text-sm text-red-600">
                All company data, assessments, and user information will be
                permanently deleted.
              </p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type <span className="font-bold">"{profile?.name}"</span> to
                confirm:
              </label>
              <input
                type="text"
                value={deleteConfirmation}
                onChange={(e) => setDeleteConfirmation(e.target.value)}
                placeholder={`Enter "${profile?.name}"`}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmation("");
                }}
                disabled={deleting}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteCompany}
                disabled={deleting || deleteConfirmation !== profile?.name}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {deleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Deleting...
                  </>
                ) : (
                  "Delete Company"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanySettings;
