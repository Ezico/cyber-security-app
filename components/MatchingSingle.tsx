"use client";
import { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { useBrandedToast } from "./ToastProvider";
import {
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaArrowRight,
  FaEnvelope,
} from "react-icons/fa";

const MOCK_COMPANY = {
  id: "mock-company-1",
  slug: "techcorp",
  name: "Cyber Career Paths Finder",
  logo_url: "/logo.jpg",
  branding_colors: {
    primary: "#0D1E56",
    secondary: "#9FB8CF",
  },
  website_url: "https://www.cybercareerpaths.co",
  contact_page: "https://www.cybercareerpaths.co",
};

export default function Matching({
  recordIdFromURL,
}: {
  recordIdFromURL: string | null;
}) {
  const { slug } = useParams();
  const [loading, setLoading] = useState(false);
  const [assessmentResults, setAssessmentResults] = useState<any>(null);
  const [recordId, setRecordId] = useState(recordIdFromURL);
  const [company, setCompany] = useState<any>(null);
  const [loadingCompany, setLoadingCompany] = useState(true);

  // Use our branded toast
  const { showSuccess, showError } = useBrandedToast();

  // Use company branding colors
  const primaryColor = company?.branding_colors?.primary || "#0D1E56";
  const secondaryColor = company?.branding_colors?.secondary || "#9FB8CF";

  const brandStyles = useMemo(
    () => ({
      mainGradient: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
      subtleGradient: `linear-gradient(135deg, ${primaryColor}15 0%, ${secondaryColor}15 100%)`,
      hoverGradient: `linear-gradient(135deg, ${primaryColor}20 0%, ${secondaryColor}20 100%)`,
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

  const handleContactRedirect = () => {
    // Track the click event
    const contactClicks = JSON.parse(
      localStorage.getItem("contactClicks") || "[]"
    );
    contactClicks.push({
      timestamp: new Date().toISOString(),
      userId: recordId || "anonymous",
      source: "assessment_results",
    });
    localStorage.setItem("contactClicks", JSON.stringify(contactClicks));

    // Open the contact page in a new tab
    window.open(
      company?.contact_page || "https://cybercareerpaths.as.me/",
      "_blank"
    );
  };

  if (loadingCompany || !recordId) {
    return <MatchingSkeletonLoader />;
  }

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
              <div className="text-white font-bold text-lg">Ready</div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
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
                Your Personalized Results
              </h1>
              <p className="text-slate-600 text-lg">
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

          {/* Results Section */}
          <div
            className="bg-white rounded-2xl shadow-sm p-8 mb-8 border"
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
              <h3 className="font-semibold text-lg text-slate-900">
                Your Personalized Career Matches
              </h3>
              <p className="mt-2 text-slate-600">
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
                        Ensure compliance with security policies and regulations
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
                      Unable to determine your role category. Please ensure you
                      completed the assessment.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center p-6 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-slate-600">
                  Loading your assessment results...
                </p>
              </div>
            )}
          </div>

          {/* Contact Call-to-Action Section */}
          <div
            className="bg-white rounded-2xl shadow-sm p-8 mb-8 border"
            style={{
              borderColor: `${primaryColor}30`,
            }}
          >
            <div className="text-center mb-6">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{
                  backgroundColor: `${primaryColor}10`,
                }}
              >
                <FaCalendarAlt
                  className="w-8 h-8"
                  style={{ color: primaryColor }}
                />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Ready to Start Your Cybersecurity Journey?
              </h3>
              <p className="text-slate-600 text-lg mb-4">
                Explore our GRC Role-Based Training and career opportunities
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column: Benefits */}
              <div>
                <h4 className="font-semibold text-slate-900 mb-4">
                  What We Offer:
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-1"
                      style={{ backgroundColor: `${primaryColor}10` }}
                    >
                      <span style={{ color: primaryColor, fontSize: "12px" }}>
                        ✓
                      </span>
                    </div>
                    <span className="text-slate-700">
                      <strong>GRC Role-Based Training</strong> - Specialized
                      programs for Governance, Risk & Compliance
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-1"
                      style={{ backgroundColor: `${primaryColor}10` }}
                    >
                      <span style={{ color: primaryColor, fontSize: "12px" }}>
                        ✓
                      </span>
                    </div>
                    <span className="text-slate-700">
                      <strong>Personalized Career Pathing</strong> - Custom
                      roadmap based on your assessment
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-1"
                      style={{ backgroundColor: `${primaryColor}10` }}
                    >
                      <span style={{ color: primaryColor, fontSize: "12px" }}>
                        ✓
                      </span>
                    </div>
                    <span className="text-slate-700">
                      <strong>Industry Certification Guidance</strong> - Prepare
                      for recognized cybersecurity certifications
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-1"
                      style={{ backgroundColor: `${primaryColor}10` }}
                    >
                      <span style={{ color: primaryColor, fontSize: "12px" }}>
                        ✓
                      </span>
                    </div>
                    <span className="text-slate-700">
                      <strong>Mentorship & Support</strong> - Guidance from
                      experienced cybersecurity professionals
                    </span>
                  </li>
                </ul>
              </div>

              {/* Right Column: Call-to-Action */}
              <div className="flex flex-col items-center justify-center">
                <div
                  className="w-full p-6 rounded-xl mb-6 text-center"
                  style={{ background: brandStyles.subtleGradient }}
                >
                  <h4 className="font-semibold text-slate-900 mb-3">
                    Schedule Your Free Consultation
                  </h4>
                  <p className="text-slate-600 text-sm mb-4">
                    Discuss your assessment results and explore our GRC training
                    programs
                  </p>
                  <button
                    onClick={handleContactRedirect}
                    className="inline-flex items-center justify-center w-full py-3 px-6 rounded-lg font-medium transition-all hover:shadow-sm text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <FaCalendarAlt className="mr-2" />
                    Book Your Consultation
                    <FaExternalLinkAlt className="ml-2 text-sm" />
                  </button>
                </div>

                <div className="text-center">
                  <p className="text-sm text-slate-500 mb-2">
                    Questions before scheduling?
                  </p>
                  <div className="flex justify-center space-x-4">
                    <a
                      href={`mailto:info@cybercareerpaths.com`}
                      className="inline-flex items-center text-sm text-slate-600 hover:text-slate-900"
                    >
                      <FaEnvelope className="mr-1" />
                      Email Us
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 text-center">
              <p className="text-sm text-slate-600 mb-4">
                Our team is ready to help you transition into cybersecurity with
                our proven training programs
              </p>
              <a
                href={
                  company?.contact_page || "https://cybercareerpaths.as.me/"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-slate-700 hover:text-slate-900 font-medium"
                onClick={handleContactRedirect}
              >
                View all available time slots
                <FaArrowRight className="ml-2" />
              </a>
            </div>
          </div>

          <p className="text-sm text-slate-500 max-w-2xl mx-auto text-center mt-8">
            Your assessment results are personalized based on your responses.
            These recommendations are tailored to help you start your
            cybersecurity journey at {company?.name}.
          </p>
        </div>
      </main>

      <footer className="bg-slate-900 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white text-sm">
            © {new Date().getFullYear()} {company?.name} • Powered by Cyber
            Career Paths Finder
          </p>
          <p className="text-slate-400 text-xs mt-1">{company?.website_url}</p>
          <div className="mt-3 flex justify-center space-x-6">
            <button
              onClick={handleContactRedirect}
              className="text-slate-400 hover:text-white text-sm flex items-center"
            >
              <FaCalendarAlt className="mr-1" />
              Schedule Consultation
            </button>
            <a
              href="mailto:info@cybercareerpaths.com"
              className="text-slate-400 hover:text-white text-sm flex items-center"
            >
              <FaEnvelope className="mr-1" />
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Skeleton Loader Component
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
