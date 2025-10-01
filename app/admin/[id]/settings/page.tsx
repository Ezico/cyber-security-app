"use client";
import React, { useEffect, useState } from "react";
import { createAdminClient } from "@/utils/supabaseAdmin";
import {
  FaSave,
  FaUpload,
  FaEye,
  FaEyeSlash,
  FaTrash,
  FaUser,
  FaCreditCard,
  FaShield,
  FaBuilding,
  FaCheck,
  FaTimes,
  FaEdit,
  FaCopy,
  FaQrcode,
  FaShieldAlt,
} from "react-icons/fa";
import { useParams } from "next/navigation";
import CompanySettingsSkeleton from "@/components/CompanySettingsSkeleton";
import CompanyNotFoundState from "@/components/CompanyNotFoundState ";

const CompanySettings = () => {
  const params = useParams(); // dynamic route param
  const [activeTab, setActiveTab] = useState("profile");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const supabase = createAdminClient();
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  // Company profile state
  const [profile, setProfile] = useState<any>(null);

  const slug = params?.id as string;
  // Loading state
  const [loading, setLoading] = useState(true);

  // Helper to show auto-hide messages
  const showMessage = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(null), 5000); // hide after 5s
  };

  // Fetch company data
  useEffect(() => {
    const fetchCompany = async () => {
      setLoading(true);
      const { data, error } = await supabase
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
        });
      }
      setLoading(false);
    };

    if (slug) fetchCompany();
  }, [slug]);

  console.log(profile);
  // Handle profile form changes
  const handleProfileChange = (field: string, value: string) => {
    setProfile((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = async (event: any) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setMessage(null);

    const filePath = `${slug}/${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage
      .from("company-logos")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      console.error("Logo upload failed:", uploadError);
      showMessage("❌ Logo upload failed. Please try again.");
      setUploading(false);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("company-logos").getPublicUrl(filePath);

    setProfile((prev: any) => ({ ...prev, logo: publicUrl }));
    // handleSaveProfile();
    setUploading(false);
    showMessage("✅ Logo uploaded successfully!");
  };

  const handleSaveProfile = async () => {
    if (!profile) return;
    setSaving(true);
    setMessage(null);

    const { error } = await supabase
      .from("companies")
      .update({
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
      })
      .eq("slug", slug);

    if (error) {
      console.error("Error updating company:", error);
      showMessage("❌ Failed to save changes.");
    } else {
      showMessage("✅ Changes saved successfully!");
    }

    setSaving(false);
  };

  const handleDeleteCompany = async () => {
    const { error } = await supabase
      .from("companies")
      .delete()
      .eq("slug", slug);
    if (error) {
      console.error("Error deleting company:", error);
    } else {
      console.log("Company deleted");
      setShowDeleteModal(false);
      // maybe redirect to /admin
    }
  };

  const profileCompletion = () => {
    const fields = [
      profile.name,
      profile.website,
      profile.industry,
      profile.logo,
      profile.primaryColor,
      profile.secondaryColor,
      profile.contactEmail,
    ];
    const completed = fields.filter(
      (field) => field && field.trim() !== ""
    ).length;
    return (completed / fields.length) * 100;
  };

  if (loading) {
    <CompanySettingsSkeleton />;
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
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          URL Slug
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-500 text-sm">
                            cybershield.app/c/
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

                <div></div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    Invite Team Member
                  </button>
                  <button className="px-6 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors">
                    Save Changes
                  </button>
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
                          {subscription.plan}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            subscription.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {subscription.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Expires: {subscription.expiryDate}
                      </p>
                      <button className="mt-4 w-full bg-blue-800 text-white py-2 rounded-lg hover:bg-blue-900 transition-colors">
                        Upgrade Plan
                      </button>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Payment Method
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">
                          {subscription.paymentMethod.type}
                        </span>
                        <span className="text-sm text-gray-600">
                          **** {subscription.paymentMethod.last4}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Expires {subscription.paymentMethod.expiry}
                      </p>
                      <button className="mt-4 w-full border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                        Update Payment Method
                      </button>
                    </div>
                  </div>
                </div>

                {/* Billing Address */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Billing Address
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={subscription.billingAddress.companyName}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    <input
                      type="text"
                      placeholder="VAT Number"
                      value={subscription.billingAddress.vatNumber}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    <input
                      type="text"
                      placeholder="Address"
                      value={subscription.billingAddress.address}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={subscription.billingAddress.city}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={subscription.billingAddress.state}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    <input
                      type="text"
                      placeholder="ZIP Code"
                      value={subscription.billingAddress.zipCode}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t">
                  <button className="px-6 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors">
                    Save Billing Information
                  </button>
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
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-gray-600">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                      <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                        Enable 2FA
                      </button>
                    </div>

                    <div className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium">Password</p>
                        <p className="text-sm text-gray-600">
                          Last changed 3 months ago
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors">
                        Change Password
                      </button>
                    </div>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="border-t pt-6 mt-6">
                  <h3 className="text-lg font-medium text-red-700 mb-4">
                    Danger Zone
                  </h3>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-red-800">
                          Delete Company Account
                        </p>
                        <p className="text-sm text-red-600">
                          Once you delete a company, there is no going back.
                          Please be certain.
                        </p>
                      </div>
                      <button
                        onClick={() => setShowDeleteModal(true)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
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

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-medium text-red-700 mb-2">
              Delete Company
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to delete your company account? This action
              cannot be undone and will permanently delete all company data,
              assessments, and user information.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteCompany}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete Company
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanySettings;
