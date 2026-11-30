"use client";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

// Site brand colours (used because there is no company branding to show).
const BRAND = { primary: "#0C1E56", secondary: "#9FB8CF" };

const COPY = {
  not_found: {
    title: "This assessment link isn't valid",
    body: (id: string) => (
      <>
        We couldn&apos;t find a company with the link{" "}
        <code className="bg-gray-100 px-2 py-1 rounded text-sm">/c/{id}</code>.
      </>
    ),
    reasons: [
      "There may be a typo in the link",
      "The company may have changed its link",
      "The company may no longer use Cyber Career Paths",
    ],
  },
  inactive: {
    title: "This assessment isn't available right now",
    body: (_id: string) => (
      <>
        This company&apos;s career assessment is currently inactive. It will be
        available again once the company reactivates its account.
      </>
    ),
    reasons: [
      "The company's account hasn't been activated yet",
      "The company's subscription has ended or is paused",
      "The company has temporarily turned off its assessment",
    ],
  },
};

export default function CompanyNotFound({
  companyId,
  reason = "not_found",
}: {
  companyId?: string;
  reason?: "not_found" | "inactive";
}) {
  const router = useRouter();
  const copy = COPY[reason];

  const primaryColor = BRAND.primary;
  const secondaryColor = BRAND.secondary;

  const brandStyles = useMemo(
    () => ({
      mainGradient: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
      subtleGradient: `linear-gradient(135deg, ${primaryColor}15 0%, ${secondaryColor}15 100%)`,
    }),
    [primaryColor, secondaryColor]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full">
        {/* Error Content */}
        <div
          className="bg-white rounded-2xl shadow-sm p-8 mb-8 border"
          style={{ borderColor: `${primaryColor}20` }}
        >
          <div className="text-center mb-6">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: `${primaryColor}10` }}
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
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              {copy.title}
            </h2>
            <p className="text-gray-600 mb-4">
              {copy.body(companyId || "unknown")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div
              className="bg-gray-50 rounded-xl p-6 border"
              style={{ borderColor: `${primaryColor}10` }}
            >
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center mr-2 text-sm"
                  style={{
                    backgroundColor: `${primaryColor}20`,
                    color: primaryColor,
                  }}
                >
                  1
                </span>
                Possible Reasons
              </h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                {copy.reasons.map((r) => (
                  <li key={r} className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-gray-400 mr-3"></span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="bg-gray-50 rounded-xl p-6 border"
              style={{ borderColor: `${secondaryColor}10` }}
            >
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center mr-2 text-sm"
                  style={{
                    backgroundColor: `${secondaryColor}20`,
                    color: secondaryColor,
                  }}
                >
                  2
                </span>
                What You Can Do
              </h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-gray-400 mr-3"></span>
                  Double-check the link with whoever sent it
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-gray-400 mr-3"></span>
                  Contact the company directly
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 rounded-full bg-gray-400 mr-3"></span>
                  Take our general career assessment instead
                </li>
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => router.push("/")}
              className="px-6 py-3 text-white rounded-lg font-semibold transition-all duration-200 hover:shadow-lg flex items-center space-x-2"
              style={{ backgroundColor: primaryColor }}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span>Return to Homepage</span>
            </button>

            <button
              onClick={() => router.back()}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center space-x-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <span>Go Back</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
