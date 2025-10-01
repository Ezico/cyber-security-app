"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, PauseCircle, PlayCircle, Trash2 } from "lucide-react";

export default function EditCompanyPage() {
  const { id } = useParams(); // company id from URL
  const router = useRouter();

  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<any>({});

  async function handleAction(action: "suspend" | "delete" | "reactivate") {
    if (loading) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/admin/companies/${company.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });

      if (!res.ok) throw new Error("Failed to perform action");
      const data = await res.json();

      alert(`Company ${action}d successfully!`);
      console.log("Updated company:", data);

      // TODO: you may want to refresh data here
    } catch (err) {
      console.error(err);
      alert(`Failed to ${action} company.`);
    } finally {
      setLoading(false);
    }
  }

  // ✅ Fetch company data
  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await fetch(`/api/admin/companies/${id}`);
        if (!res.ok) throw new Error("Failed to fetch company");
        const data = await res.json();
        setCompany(data);
        setFormData(data); // initialize form with values
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCompany();
  }, [id]);

  // ✅ Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [id.replace(/-/g, "_")]: value }));
  };

  // ✅ Submit updates
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/admin/companies/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to update company");
      alert("Company updated successfully!");
      router.push("/admin/companies"); // navigate back after save
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  // 🔹 Skeleton while loading
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8 animate-pulse">
          {/* Header skeleton */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="h-6 w-40 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 w-60 bg-gray-200 rounded"></div>
            </div>
            <div className="h-6 w-32 bg-gray-200 rounded"></div>
          </div>

          {/* Card skeleton */}
          <div className="bg-white rounded-xl card-shadow p-6 mb-6">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 rounded-lg bg-gray-200"></div>
              <div className="ml-4 space-y-2">
                <div className="h-5 w-48 bg-gray-200 rounded"></div>
                <div className="h-4 w-32 bg-gray-200 rounded"></div>
              </div>
            </div>

            {/* Form fields skeleton */}
            <div className="space-y-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="h-10 bg-gray-200 rounded"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 🔹 Not found
  if (!company) return <p className="p-6">Company not found.</p>;

  // ✅ Your exact UI (unchanged), just with values + handlers wired up:
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Company</h1>
            <p className="text-gray-600">
              Update company information and settings
            </p>
          </div>
          <a
            href="/admin/companies"
            className=" flex text-primary hover:text-blue-800 font-medium"
          >
            <ArrowLeft className="mr-2" /> Back to Companies
          </a>
        </div>

        {/* Company Info Card */}
        <div className="bg-white rounded-xl card-shadow p-6 mb-6">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-2xl">
              {company.name?.[0] || "C"}
            </div>
            <div className="ml-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {company.name}
              </h2>
              <p className="text-gray-600">ID: {company.id}</p>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Subscription Info */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4 border-b pb-2">
                Subscription Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subscription Plan *
                  </label>
                  <select
                    id="subscription-plan"
                    value={formData.subscription_plan || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="per_seat">Per Seat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subscription Status *
                  </label>
                  <select
                    id="subscription-status"
                    value={formData.subscription_status || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="active">Active</option>
                    <option value="past_due">Past Due</option>
                    <option value="canceled">Canceled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Trial Ends At
                  </label>
                  <input
                    type="date"
                    id="trial-ends-at"
                    value={formData.trial_ends_at?.split("T")[0] || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Administrative Controls */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4 border-b pb-2">
                Administrative Controls
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Remaining Seats
                  </label>
                  <input
                    type="number"
                    id="remaining-seats"
                    value={formData.remaining_seats || 0}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Admin Email *
                  </label>
                  <input
                    type="email"
                    id="admin-email"
                    value={formData.contact_email || ""}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Company Metadata */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4 border-b pb-2">
                Company Metadata
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Website URL
                  </label>
                  <input
                    type="url"
                    id="website-url"
                    value={formData.website_url || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Industry
                  </label>
                  <select
                    id="industry"
                    value={formData.industry || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Select industry</option>
                    <option value="technology">Technology</option>
                    <option value="finance">Finance</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="education">Education</option>
                    <option value="government">Government</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    value={formData.contact_email || ""}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
            </div>

            {/* Form Actions */}

            <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-4 pt-4">
              {/* Replace just the action buttons with handlers */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  id="suspendBtn"
                  onClick={() => handleAction("suspend")}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Suspend Account"}
                </button>

                <button
                  type="button"
                  id="reactivateBtn"
                  onClick={() => handleAction("reactivate")}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors hidden"
                  disabled={loading}
                >
                  <PlayCircle className="mr-2" />
                  {loading ? "Processing..." : "Reactivate Account"}
                </button>

                <button
                  type="button"
                  id="deleteBtn"
                  onClick={() => handleAction("delete")}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Delete Account"}
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => router.push("/admin/companies")}
                  className="px-4 py-2 text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-blue-800 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
