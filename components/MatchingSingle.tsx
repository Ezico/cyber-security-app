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
  name: "Cyber Career Paths Finder",
  logo_url: "/logo.jpg",
  branding_colors: {
    primary: "#0C1E56",
    secondary: "#9FB8CF",
  },
  website_url: "https://techcorp.example",
};

export default function Matching({
  recordIdFromURL,
}: {
  recordIdFromURL: string | null;
}) {
  const { slug } = useParams();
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
  const primaryColor = company?.branding_colors?.primary || "#0C1E56";
  const secondaryColor = company?.branding_colors?.secondary || "#9FB8CF";

  const brandStyles = useMemo(
    () => ({
      mainGradient: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
      subtleGradient: `linear-gradient(135deg, ${primaryColor}15 0%, ${secondaryColor}15 100%)`,
    }),
    [primaryColor, secondaryColor]
  );

  useEffect(() => {
    setLoadingCompany(false);
    setCompany(MOCK_COMPANY);
    const results = sessionStorage.getItem("assessmentResults");
    if (results) {
      try {
        const parsedResults = JSON.parse(results);
        setAssessmentResults(parsedResults);
        console.log("Assessment results loaded:", parsedResults);
        // Show success message with results
        showSuccess(
          `Welcome to your assessment results!`,
          MOCK_COMPANY.branding_colors
        );
      } catch (error) {
        console.error("Error parsing assessment results:", error);
        showError("Error loading assessment results");
      }
    }
  }, []);

  const [formData, setFormData] = useState({
    schedule_call: "",
  });

  const handleScheduleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    setFormData((prev) => ({
      ...prev,
      schedule_call: value,
    }));
    setShowCallButton(value === "yes");
  };

  if (loadingCompany || !recordId) {
    return <MatchingSkeletonLoader />;
  }

  console.log("Rendering Matching component with company:", company);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Enhanced Header */}
      <header
        className="sticky top-0 z-10 shadow-lg"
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
                    className="w-12 h-12 rounded-lg object-cover"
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
              <div className="text-white font-bold text-lg">Ready</div>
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Your Personalized Results
              </h1>
              <p className="text-gray-600 text-lg">
                Based on your assessment, here are your ideal cybersecurity
                career paths at {company?.name}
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
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Background Analysis
                  </h3>
                  <p className="text-gray-600 text-sm">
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
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Personality Fit
                  </h3>
                  <p className="text-gray-600 text-sm">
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
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Learning Style
                  </h3>
                  <p className="text-gray-600 text-sm">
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
                  className="font-semibold text-gray-900 mb-3"
                  style={{ color: primaryColor }}
                >
                  Our Matching Process
                </h3>
                <p className="text-gray-700 mb-4">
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
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Section - Now Visible by Default */}
          <div
            className="bg-white rounded-2xl shadow-sm p-8 mb-6 border"
            style={{
              borderColor: `${primaryColor}30`,
            }}
          >
            <div className="text-center mb-6">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 opacity-100"
                style={{
                  backgroundColor: `${primaryColor}10`,
                }}
              >
                <svg
                  className="w-6 h-6 opacity-100"
                  style={{ color: primaryColor }}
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
              <h3 className="font-semibold text-lg text-gray-900">
                Your Personalized Career Matches
              </h3>
              <p className="mt-2 text-gray-600">
                {assessmentResults
                  ? `Based on your assessment, here are your top ${
                      assessmentResults?.roleCategory === "technical"
                        ? "2 technical"
                        : "2 non-technical"
                    } cybersecurity career matches:`
                  : "Loading your assessment results..."}
              </p>
            </div>

            {assessmentResults ? (
              <div className="grid gap-4">
                {assessmentResults?.roleCategory === "technical" && (
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 text-center mb-2">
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
                      <p className="text-gray-600 text-sm mb-4">
                        Monitor security alerts and respond to incidents in
                        real-time
                      </p>
                      <a
                        href="/results/technical/soc-analyst"
                        className="inline-block w-full text-center text-white py-2 px-4 rounded-lg transition-colors hover:shadow-lg"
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
                      <p className="text-gray-600 text-sm mb-4">
                        Simulate cyber attacks to identify vulnerabilities
                      </p>
                      <a
                        href="/results/technical/penetration-tester"
                        className="inline-block w-full text-center text-white py-2 px-4 rounded-lg transition-colors hover:shadow-lg"
                        style={{ backgroundColor: secondaryColor }}
                      >
                        View Details
                      </a>
                    </div>
                  </div>
                )}

                {assessmentResults?.roleCategory === "non-technical" && (
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900 text-center mb-2">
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
                      <p className="text-gray-600 text-sm mb-4">
                        Ensure compliance with security policies and regulations
                      </p>
                      <a
                        href="/results/non-technical/grc-specialist"
                        className="inline-block w-full text-center text-white py-2 px-4 rounded-lg transition-colors hover:shadow-lg"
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
                      <p className="text-gray-600 text-sm mb-4">
                        Educate employees about security best practices
                      </p>
                      <a
                        href="/results/non-technical/security-trainer"
                        className="inline-block w-full text-center text-white py-2 px-4 rounded-lg transition-colors hover:shadow-lg"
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
                      Unable to determine your role category. Please ensure you
                      completed the assessment.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-gray-600">
                  Loading your assessment results...
                </p>
              </div>
            )}

            {/* Optional Schedule a Call Section */}
            {hasSchedulingLink && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="text-center mb-4">
                  <h4 className="font-semibold text-gray-900">
                    Want to discuss your results?
                  </h4>
                  <p className="text-gray-600 mt-1">
                    Schedule a call with our team to discuss your assessment
                    results and career opportunities.
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  <select
                    name="schedule_call"
                    value={formData.schedule_call}
                    onChange={handleScheduleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:ring-2 focus:outline-none transition-all mb-4"
                    style={{ focusRingColor: primaryColor }}
                  >
                    <option value="">Would you like to schedule a call?</option>
                    <option value="yes">
                      Yes, I would like to schedule a call
                    </option>
                    <option value="no">No, not at the moment</option>
                  </select>

                  {showCallButton && company?.scheduling_link && (
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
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
                          <h5 className="font-medium text-gray-900">
                            Schedule a Call
                          </h5>
                          <p className="text-sm text-gray-600 mb-3">
                            {company.scheduling_description ||
                              "Schedule a call with our team to discuss your assessment results and career opportunities."}
                          </p>
                          <a
                            href={company.scheduling_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 rounded-lg transition-colors hover:shadow-lg"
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
              </div>
            )}
          </div>

          <p className="text-sm text-gray-500 max-w-2xl mx-auto text-center mt-8">
            Your assessment results are personalized based on your responses.
            These recommendations are tailored to help you start your
            cybersecurity journey at {company?.name}.
          </p>
        </div>
      </main>

      <footer className="bg-gray-900 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white text-sm">
            © {new Date().getFullYear()} {company?.name} • Powered by Cyber
            Career Paths Finder
          </p>
          <p className="text-gray-400 text-xs mt-1">{company?.website_url}</p>
        </div>
      </footer>
    </div>
  );
}

// Skeleton Loader Component (same as before)
const MatchingSkeletonLoader = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 animate-pulse">
    {/* Header Skeleton */}
    <div className="bg-gray-300 py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gray-400 rounded-xl"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-400 rounded w-24"></div>
              <div className="h-6 bg-gray-400 rounded w-32"></div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="h-3 bg-gray-400 rounded w-20"></div>
            <div className="h-5 bg-gray-400 rounded w-16"></div>
          </div>
        </div>
      </div>
    </div>

    {/* Main Content Skeleton */}
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* How We Match Section Skeleton */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gray-300 rounded-2xl mx-auto mb-4"></div>
            <div className="h-8 bg-gray-300 rounded w-64 mx-auto mb-3"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-gray-50 rounded-xl p-6">
                <div className="w-12 h-12 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto mb-3"></div>
                <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              </div>
            ))}
          </div>

          <div className="bg-gray-100 rounded-xl p-6">
            <div className="h-5 bg-gray-300 rounded w-48 mb-3"></div>
            <div className="h-3 bg-gray-200 rounded w-64 mb-4"></div>
            <div className="grid md:grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-gray-300 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-48"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results Section Skeleton */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-gray-300 rounded-full mx-auto mb-3"></div>
            <div className="h-5 bg-gray-300 rounded w-64 mx-auto mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-96 mx-auto"></div>
          </div>

          <div className="space-y-4">
            {[1, 2].map((item) => (
              <div key={item} className="bg-gray-100 p-6 rounded-xl">
                <div className="h-6 bg-gray-300 rounded w-32 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-48 mb-4"></div>
                <div className="h-10 bg-gray-300 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  </div>
);
