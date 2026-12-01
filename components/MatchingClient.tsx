"use client";
import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import CallUsButton from "./CallUsButton";
import { useBrandedToast } from "./ToastProvider";
import { supabaseAdmin } from "@/utils/supabase";
import { FaCalendarAlt } from "react-icons/fa";

const MOCK_COMPANY = {
  id: "mock-company-1",
  slug: "techcorp",
  name: "TechCorp Inc.",
  logo_url:
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
  branding_colors: {
    primary: "#07553B",
    secondary: "#CED46A",
  },
  website_url: "https://techcorp.example",
};

export default function Matching({
  recordIdFromURL,
}: {
  recordIdFromURL: string | null;
}) {
  const { slug } = useParams();
  const [formClicked, setFormClicked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showCallButton, setShowCallButton] = useState(false);
  const [assessmentResults, setAssessmentResults] = useState<any>(null);
  const [recordId, setRecordId] = useState(recordIdFromURL);
  const [company, setCompany] = useState<any>(null);
  const [loadingCompany, setLoadingCompany] = useState(true);
  const [hasSchedulingLink, setHasSchedulingLink] = useState(false);

  // Use our branded toast
  const { showSuccess, showError, showInfo } = useBrandedToast();

  // Use company branding colors
  const primaryColor = company?.branding_colors?.primary || "#0D1E56";
  const secondaryColor = company?.branding_colors?.secondary || "#9FB8CF";

  const brandStyles = useMemo(
    () => ({
      mainGradient: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
      subtleGradient: `linear-gradient(135deg, ${primaryColor}15 0%, ${secondaryColor}15 100%)`,
    }),
    [primaryColor, secondaryColor]
  );

  useEffect(() => {
    const fetchCompany = async () => {
      if (!slug) {
        setLoadingCompany(false);
        return;
      }

      const { data, error } = await supabaseAdmin
        .from("companies")
        .select(
          "id, name, slug, logo_url, website_url, branding_colors, contact_email, contact_phone, scheduling_link, scheduling_description"
        )
        .eq("slug", slug)
        .single();

      if (error) {
        console.error("Error fetching company:", error.message);
        setCompany(MOCK_COMPANY);
        showError(
          "Company data not found. Using default settings.",
          MOCK_COMPANY.branding_colors
        );
      } else {
        setCompany(data || MOCK_COMPANY);
        // Check if company has a scheduling link
        setHasSchedulingLink(!!data?.scheduling_link);
        showInfo(
          `Welcome to ${data?.name || MOCK_COMPANY.name}'s assessment`,
          data?.branding_colors || MOCK_COMPANY.branding_colors,
          3000
        );
      }

      setLoadingCompany(false);
    };

    fetchCompany();

    // Get assessment results from sessionStorage
    const results = sessionStorage.getItem("assessmentResults");
    if (results) {
      try {
        const parsedResults = JSON.parse(results);
        setAssessmentResults(parsedResults);
        console.log("Assessment results loaded:", parsedResults);
      } catch (error) {
        console.error("Error parsing assessment results:", error);
        showError("Error loading assessment results");
      }
    }
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile_contact: "",
    career_interest_duration: "",
    schedule_call: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "schedule_call") {
      setShowCallButton(value === "yes");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    setLoading(true);
    e.preventDefault();

    try {
      const updatedData = {
        ...formData,
        schedule_call: formData.schedule_call === "yes",
        completed_at: new Date().toISOString(),
      };

      // console.log("Updating record with ID:", recordId);
      // Saves contact details onto this result AND logs the submission, in one
      // database function (visitors have no direct access to the assessments table).
      const { error } = await supabaseAdmin.rpc("complete_assessment", {
        p_assessment_id: recordId,
        p_name: updatedData.name,
        p_email: updatedData.email,
        p_mobile_contact: updatedData.mobile_contact,
        p_career_interest_duration: updatedData.career_interest_duration,
        p_schedule_call: updatedData.schedule_call,
      });

      if (error) {
        console.error("Update error:", error);
        showError(
          "Error submitting details. Please try again.",
          company?.branding_colors
        );
      } else {
        console.log("Form submitted successfully, showing results...");
        setFormClicked(true);

        // Show success toast with company branding
        showSuccess(
          "Details submitted successfully! View your career matches below.",
          company?.branding_colors
        );

        // (the submission analytics row is now written inside complete_assessment)
      }
    } catch (error) {
      console.error("Submission error:", error);
      showError(
        "Unexpected error. Please try again.",
        company?.branding_colors
      );
    } finally {
      setLoading(false);
    }
  };

  if (loadingCompany || !recordId) {
    return <MatchingSkeletonLoader />;
  }
  // setCompany(MOCK_COMPANY);
  console.log("Rendering Matching component with company:", company);
  return (
    <div className="min-h-screen bg-[#F7F9FB]">
      {/* Enhanced Header */}
      <header
        className="sticky top-0 z-10 shadow-sm"
        style={{ background: brandStyles.mainGradient }}
      >
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-xl backdrop-blur-sm flex items-center justify-center p-2 border-2 border-white/30">
                {company?.logo_url ? (
                  <img
                    src={company.logo_url}
                    alt={company.name}
                    className="w-12 h-12 rounded-2xl object-cover"
                  />
                ) : (
                  <span className="text-white font-bold text-xl">
                    {company?.name?.charAt(0)}
                  </span>
                )}
              </div>
              <div className="text-white">
                <div className="text-sm opacity-90">Career Assessment</div>
                <div className="text-xl font-semibold">{company?.name}</div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-white/80 text-sm">Your Results</div>
              <div className="text-white font-bold text-lg">
                {formClicked ? "Ready" : "Pending"}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* How We Match Section */}
          <div
            className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8 border"
            style={{ borderColor: `${primaryColor}15` }}
          >
            <div
              className="p-8 text-center border-b"
              style={{
                borderColor: `${primaryColor}10`,
                background: brandStyles.subtleGradient,
              }}
            >
              <div className="flex justify-center mb-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${primaryColor}20` }}
                >
                  <svg
                    className="w-8 h-8"
                    style={{ color: primaryColor }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                How We Match You
              </h1>
              <p className="text-slate-600 text-lg">
                Our algorithm analyzes multiple factors to find your ideal
                cybersecurity path at {company?.name}
              </p>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div
                  className="bg-white rounded-xl shadow-sm p-6 border text-center"
                  style={{ borderColor: `${primaryColor}20` }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${primaryColor}10` }}
                  >
                    <span className="font-bold" style={{ color: primaryColor }}>
                      1
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-3">
                    Background Analysis
                  </h3>
                  <p className="text-slate-600 text-sm">
                    We consider your professional experience and existing skills
                    that can transfer to cybersecurity.
                  </p>
                </div>

                <div
                  className="bg-white rounded-xl shadow-sm p-6 border text-center"
                  style={{ borderColor: `${secondaryColor}20` }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${secondaryColor}10` }}
                  >
                    <span
                      className="font-bold"
                      style={{ color: secondaryColor }}
                    >
                      2
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-3">
                    Personality Fit
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Your work style, problem-solving approach, and communication
                    preferences.
                  </p>
                </div>

                <div
                  className="bg-white rounded-xl shadow-sm p-6 border text-center"
                  style={{ borderColor: `${primaryColor}20` }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${primaryColor}10` }}
                  >
                    <span className="font-bold" style={{ color: primaryColor }}>
                      3
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-3">
                    Learning Style
                  </h3>
                  <p className="text-slate-600 text-sm">
                    How you prefer to learn and develop new skills for a
                    sustainable career path.
                  </p>
                </div>
              </div>

              <div
                className="rounded-xl p-6"
                style={{
                  backgroundColor: `${secondaryColor}10`,
                  border: `1px solid ${secondaryColor}30`,
                }}
              >
                <h3
                  className="font-semibold text-slate-900 mb-3"
                  style={{ color: primaryColor }}
                >
                  Our Matching Process
                </h3>
                <p className="text-slate-700 mb-4">
                  Based on your assessment responses, we've analyzed your:
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Technical aptitude - Your comfort level with technology and systems",
                    "Work preferences - Whether you thrive in hands-on or strategic roles",
                    "Transferable skills - Existing abilities that apply to cybersecurity",
                    "Career motivations - What drives your professional satisfaction",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <span style={{ color: primaryColor }}>✓</span>
                      <span className="text-slate-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Registration Section */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Ready to see your personalized results?
            </h2>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              We've analyzed your responses and prepared personalized
              recommendations for your cybersecurity career path at{" "}
              {company?.name}.
            </p>

            <div
              className="bg-white rounded-2xl shadow-sm p-8 mb-8 border"
              style={{ borderColor: `${primaryColor}20` }}
            >
              <div className="text-center mb-6">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: `${primaryColor}10` }}
                >
                  <svg
                    className="w-6 h-6"
                    style={{ color: primaryColor }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <h3
                  className="font-semibold text-lg"
                  style={{ color: primaryColor }}
                >
                  Registration Required
                </h3>
                <p className="text-slate-600 mt-2">
                  To access your personalized cybersecurity career
                  recommendations, please complete the registration form below.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div>
                  <input
                    name="name"
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:outline-none transition-all"
                    style={{ focusRingColor: primaryColor }}
                  />
                </div>

                <div>
                  <input
                    name="email"
                    type="email"
                    placeholder="E-mail"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:outline-none transition-all"
                    style={{ focusRingColor: primaryColor }}
                  />
                </div>

                <div>
                  <input
                    name="mobile_contact"
                    type="tel"
                    placeholder="Mobile No."
                    value={formData.mobile_contact}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:outline-none transition-all"
                    style={{ focusRingColor: primaryColor }}
                  />
                </div>

                <div>
                  <input
                    name="career_interest_duration"
                    type="text"
                    value={formData.career_interest_duration}
                    onChange={handleChange}
                    required
                    placeholder="Career Interest Duration"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:outline-none transition-all"
                    style={{ focusRingColor: primaryColor }}
                  />
                  <small className="text-xs text-slate-500 block mt-2 text-left">
                    How long have you been thinking about a career in
                    cybersecurity?
                  </small>
                </div>

                {/* Conditionally render Schedule a Call field */}
                {hasSchedulingLink && (
                  <div className="md:col-span-2">
                    <select
                      name="schedule_call"
                      value={formData.schedule_call}
                      onChange={handleChange}
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white focus:ring-2 focus:outline-none transition-all"
                      style={{ focusRingColor: primaryColor }}
                    >
                      <option value="">Schedule a call</option>
                      <option value="yes">
                        Yes, I would like to schedule a call
                      </option>
                      <option value="no">No, not at the moment</option>
                    </select>
                    <small className="text-xs text-slate-500 block mt-2 text-left">
                      Would you like to schedule a call with us?
                    </small>
                  </div>
                )}

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full text-white rounded-lg font-semibold py-4 transition-all duration-200 hover:shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Submitting...</span>
                      </div>
                    ) : (
                      "Submit Registration"
                    )}
                  </button>
                </div>
              </form>

              {/* Updated Schedule a Call Button - Matches Settings Preview */}
              {showCallButton &&
                hasSchedulingLink &&
                company?.scheduling_link && (
                  <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-start space-x-3">
                      <div
                        className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${primaryColor}20` }}
                      >
                        <FaCalendarAlt
                          className="text-lg"
                          style={{ color: primaryColor }}
                        />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-medium text-slate-900">
                          Schedule a Call
                        </h5>
                        <p className="text-sm text-slate-600 mb-3">
                          {company.scheduling_description ||
                            "Schedule a call with our team to discuss your assessment results and career opportunities."}
                        </p>
                        <a
                          href={company.scheduling_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 rounded-lg transition-colors hover:shadow-sm"
                          style={{
                            backgroundColor: primaryColor,
                            color: "white",
                          }}
                        >
                          <FaCalendarAlt className="mr-2" />
                          Book a Call
                        </a>
                      </div>
                    </div>
                  </div>
                )}
            </div>

            {/* Results Section */}
            <div
              className={`bg-white rounded-2xl shadow-sm p-8 mb-6 border transition-all duration-300 ${
                formClicked ? "opacity-100" : "opacity-60"
              }`}
              style={{
                borderColor: formClicked ? `${primaryColor}30` : "#E5E7EB",
              }}
            >
              <div className="text-center mb-6">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${
                    formClicked ? "opacity-100" : "opacity-50"
                  }`}
                  style={{
                    backgroundColor: formClicked
                      ? `${primaryColor}10`
                      : "#F3F4F6",
                  }}
                >
                  <svg
                    className={`w-6 h-6 ${
                      formClicked ? "opacity-100" : "opacity-50"
                    }`}
                    style={{ color: formClicked ? primaryColor : "#9CA3AF" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3
                  className={`font-semibold text-lg ${
                    formClicked ? "text-slate-900" : "text-slate-500"
                  }`}
                >
                  {formClicked
                    ? "Step 2: View your personalized career matches"
                    : "Step 2: View your personalized career matches (Locked)"}
                </h3>
                <p
                  className={`mt-2 ${
                    formClicked ? "text-slate-600" : "text-slate-500"
                  }`}
                >
                  {formClicked
                    ? `Thank you for registering! Based on your assessment, here are your top ${
                        assessmentResults?.roleCategory === "technical"
                          ? "2 technical"
                          : "2 non-technical"
                      } cybersecurity career matches:`
                    : "After completing the registration form above, you'll see your personalized cybersecurity career matches."}
                </p>
              </div>

              {formClicked ? (
                <div className="grid gap-4">
                  {assessmentResults?.roleCategory === "technical" && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 text-center mb-2">
                        Your Technical Role Matches
                      </h4>

                      <div
                        className="bg-white p-6 rounded-xl border shadow-sm"
                        style={{ borderColor: `${primaryColor}20` }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h5
                            className="font-semibold"
                            style={{ color: primaryColor }}
                          >
                            SOC Analyst
                          </h5>
                          <span
                            className="text-sm text-white px-3 py-1 rounded-full"
                            style={{ backgroundColor: primaryColor }}
                          >
                            95% Match
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm mb-4">
                          Monitor security alerts and respond to incidents in
                          real-time
                        </p>
                        <a
                          href="/results/technical/soc-analyst"
                          className="inline-block w-full text-center text-white py-2 px-4 rounded-lg transition-colors hover:shadow-sm"
                          style={{ backgroundColor: primaryColor }}
                        >
                          View Details
                        </a>
                      </div>

                      <div
                        className="bg-white p-6 rounded-xl border shadow-sm"
                        style={{ borderColor: `${secondaryColor}20` }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h5
                            className="font-semibold"
                            style={{ color: secondaryColor }}
                          >
                            Penetration Tester
                          </h5>
                          <span
                            className="text-sm px-3 py-1 rounded-full"
                            style={{
                              backgroundColor: secondaryColor,
                              color: primaryColor,
                            }}
                          >
                            87% Match
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm mb-4">
                          Simulate cyber attacks to identify vulnerabilities
                        </p>
                        <a
                          href="/results/technical/penetration-tester"
                          className="inline-block w-full text-center text-white py-2 px-4 rounded-lg transition-colors hover:shadow-sm"
                          style={{ backgroundColor: secondaryColor }}
                        >
                          View Details
                        </a>
                      </div>
                    </div>
                  )}

                  {assessmentResults?.roleCategory === "non-technical" && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 text-center mb-2">
                        Your Non-Technical Role Matches
                      </h4>

                      <div
                        className="bg-white p-6 rounded-xl border shadow-sm"
                        style={{ borderColor: `${primaryColor}20` }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h5
                            className="font-semibold"
                            style={{ color: primaryColor }}
                          >
                            GRC Specialist
                          </h5>
                          <span
                            className="text-sm text-white px-3 py-1 rounded-full"
                            style={{ backgroundColor: primaryColor }}
                          >
                            92% Match
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm mb-4">
                          Ensure compliance with security policies and
                          regulations
                        </p>
                        <a
                          href="/results/non-technical/grc-specialist"
                          className="inline-block w-full text-center text-white py-2 px-4 rounded-lg transition-colors hover:shadow-sm"
                          style={{ backgroundColor: primaryColor }}
                        >
                          View Details
                        </a>
                      </div>

                      <div
                        className="bg-white p-6 rounded-xl border shadow-sm"
                        style={{ borderColor: `${secondaryColor}20` }}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h5
                            className="font-semibold"
                            style={{ color: secondaryColor }}
                          >
                            Security Awareness Trainer
                          </h5>
                          <span
                            className="text-sm px-3 py-1 rounded-full"
                            style={{
                              backgroundColor: secondaryColor,
                              color: primaryColor,
                            }}
                          >
                            84% Match
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm mb-4">
                          Educate employees about security best practices
                        </p>
                        <a
                          href="/results/non-technical/security-trainer"
                          className="inline-block w-full text-center text-white py-2 px-4 rounded-lg transition-colors hover:shadow-sm"
                          style={{ backgroundColor: secondaryColor }}
                        >
                          View Details
                        </a>
                      </div>
                    </div>
                  )}

                  {!assessmentResults?.roleCategory && (
                    <div className="text-center p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                      <p className="text-yellow-800">
                        Unable to determine your role category. Please ensure
                        you completed the assessment.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid gap-4">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-500 text-center mb-2">
                      Your Personalized Matches
                    </h4>
                    {[1, 2].map((item) => (
                      <div
                        key={item}
                        className="bg-slate-100 p-6 rounded-xl border border-slate-200"
                      >
                        <div className="flex items-center justify-center h-20">
                          <span className="text-slate-500 font-medium flex items-center space-x-2">
                            <span>🔒</span>
                            <span>Locked - Complete Registration</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <p className="text-sm text-slate-500 max-w-2xl mx-auto">
              Your information helps us improve our recommendations and keep you
              updated with relevant cybersecurity resources from {company?.name}
              .
            </p>
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white text-sm">
            © {new Date().getFullYear()} {company?.name} • Powered by Cyber
            Career Paths Finder
          </p>
          <p className="text-slate-400 text-xs mt-1">{company?.website_url}</p>
        </div>
      </footer>
    </div>
  );
}

// Skeleton Loader Component (same as before)
const MatchingSkeletonLoader = () => (
  <div className="min-h-screen bg-[#F7F9FB] animate-pulse">
    {/* Header Skeleton */}
    <div className="bg-slate-300 py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-slate-400 rounded-xl"></div>
            <div className="space-y-2">
              <div className="h-4 bg-slate-400 rounded w-24"></div>
              <div className="h-6 bg-slate-400 rounded w-32"></div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="h-3 bg-slate-400 rounded w-20"></div>
            <div className="h-5 bg-slate-400 rounded w-16"></div>
          </div>
        </div>
      </div>
    </div>

    {/* Main Content Skeleton */}
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* How We Match Section Skeleton */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-slate-300 rounded-2xl mx-auto mb-4"></div>
            <div className="h-8 bg-slate-300 rounded w-64 mx-auto mb-3"></div>
            <div className="h-4 bg-slate-200 rounded w-96 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-slate-50 rounded-xl p-6">
                <div className="w-12 h-12 bg-slate-300 rounded-full mx-auto mb-4"></div>
                <div className="h-4 bg-slate-300 rounded w-3/4 mx-auto mb-3"></div>
                <div className="h-3 bg-slate-200 rounded w-full mb-1"></div>
                <div className="h-3 bg-slate-200 rounded w-5/6"></div>
              </div>
            ))}
          </div>

          <div className="bg-slate-100 rounded-xl p-6">
            <div className="h-5 bg-slate-300 rounded w-48 mb-3"></div>
            <div className="h-3 bg-slate-200 rounded w-64 mb-4"></div>
            <div className="grid md:grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-slate-300 rounded"></div>
                  <div className="h-3 bg-slate-200 rounded w-48"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Registration Form Skeleton */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-slate-300 rounded-full mx-auto mb-3"></div>
            <div className="h-5 bg-slate-300 rounded w-56 mx-auto mb-2"></div>
            <div className="h-3 bg-slate-200 rounded w-80 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-12 bg-slate-200 rounded-lg"></div>
            ))}
          </div>

          <div className="h-12 bg-slate-300 rounded-lg"></div>
        </div>

        {/* Results Section Skeleton */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-slate-300 rounded-full mx-auto mb-3"></div>
            <div className="h-5 bg-slate-300 rounded w-64 mx-auto mb-2"></div>
            <div className="h-3 bg-slate-200 rounded w-96 mx-auto"></div>
          </div>

          <div className="space-y-4">
            {[1, 2].map((item) => (
              <div key={item} className="bg-slate-100 p-6 rounded-xl">
                <div className="h-6 bg-slate-300 rounded w-32 mb-3"></div>
                <div className="h-4 bg-slate-200 rounded w-48 mb-4"></div>
                <div className="h-10 bg-slate-300 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  </div>
);
