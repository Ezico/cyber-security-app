"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Onboarding() {
  const router = useRouter();
  const totalSteps = 4;
  const [currentStep, setCurrentStep] = useState(1);

  // Form state (all fields present)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [timezone, setTimezone] = useState("pst");
  const [language, setLanguage] = useState("en");

  const [companyName, setCompanyName] = useState("");
  const [companySlug, setCompanySlug] = useState("");
  const [companySlugEdited, setCompanySlugEdited] = useState(false); // track manual edits
  const [website_url, setWebsite_url] = useState("");
  const [industry, setIndustry] = useState("");

  const [confirmTos, setConfirmTos] = useState(false);

  // UI state
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [slugError, setSlugError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Password strength helper
  const getPasswordStrength = () => {
    let strength = 0;
    if (password.length >= 10) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;

    if (strength < 50)
      return { label: "Weak password", color: "#EF4444", strength };
    if (strength < 75)
      return { label: "Medium password", color: "#F59E0B", strength };
    return { label: "Strong password", color: "#10B981", strength };
  };
  const { label, color, strength } = getPasswordStrength();

  // Debounce slug check
  useEffect(() => {
    if (!companySlug) {
      setSlugAvailable(null);
      return;
    }

    const timeout = setTimeout(async () => {
      setChecking(true);
      try {
        const res = await fetch(`/api/check-slug?slug=${companySlug}`);
        const { available } = await res.json();
        setSlugAvailable(available);
      } catch (err) {
        setSlugAvailable(null);
      } finally {
        setChecking(false);
      }
    }, 500); // debounce

    return () => clearTimeout(timeout);
  }, [companySlug]);

  // Auto-generate slug from companyName unless user has edited slug manually
  useEffect(() => {
    if (!companySlugEdited) {
      const generated = companyName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      setCompanySlug(generated);
      setSlugError(null);
    }
  }, [companyName, companySlugEdited]);

  // Slug sanitization handler (when user types in slug input)
  const handleSlugInput = (value: string) => {
    setCompanySlugEdited(true); // user is editing manually
    const sanitized = value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    setCompanySlug(sanitized);
    setSlugError(null);
  };

  // Basic email validation
  const isValidEmail = (v: string) => /\S+@\S+\.\S+/.test(v);

  // Validate slug format (not uniqueness)
  const validateSlugFormat = (slug: string) => {
    if (!slug) {
      setSlugError("Slug is required.");
      return false;
    }
    if (!/^[a-z0-9-]+$/.test(slug)) {
      setSlugError(
        "Slug must contain only lowercase letters, numbers and dashes."
      );
      return false;
    }
    if (slug.length < 3) {
      setSlugError("Slug must be at least 3 characters.");
      return false;
    }
    setSlugError(null);
    return true;
  };

  // Validate each step before moving on
  const validateStep = (): boolean => {
    // Clear previous error
    setErrorMessage(null);

    if (currentStep === 1) {
      if (!email || !isValidEmail(email)) {
        setErrorMessage("Please enter a valid email address.");
        return false;
      }
      if (!password || password.length < 8) {
        setErrorMessage("Password must be at least 8 characters long.");
        return false;
      }
      // We only require final confirm TOS on step 4, not here (keeps low friction)
    }

    if (currentStep === 2) {
      if (!fullName) {
        setErrorMessage("Full name is required.");
        return false;
      }
      if (!timezone) {
        setErrorMessage("Please select a timezone.");
        return false;
      }
      if (!language) {
        setErrorMessage("Please select a preferred language.");
        return false;
      }
    }

    if (currentStep === 3) {
      if (!companyName) {
        setErrorMessage("Company name is required.");
        return false;
      }
      // validate slug format
      if (!validateSlugFormat(companySlug)) {
        setErrorMessage(slugError || "Please fix the company slug.");
        return false;
      }
    }

    if (currentStep === 4) {
      if (!confirmTos) {
        setErrorMessage(
          "You must confirm the Terms of Service to complete setup."
        );
        return false;
      }
    }

    setErrorMessage(null);
    return true;
  };

  const prevStep = () => {
    setErrorMessage(null);
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  // Next step (or submit at final step)
  const nextStep = async () => {
    if (!validateStep()) return;

    // If not final step, just advance
    if (currentStep < totalSteps) {
      setCurrentStep((s) => s + 1);
      return;
    }

    // Final step -> submit
    await handleSubmit();
  };

  // Submit onboarding to server-side API
  const handleSubmit = async () => {
    setLoading(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          fullName,
          phone,
          timezone,
          language,
          companyName,
          companySlug,
          website_url,
          industry,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      // ✅ Success → redirect to login
      router.push(data.redirectTo || "/login");
    } catch (err: any) {
      setErrorMessage(err.message || "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F9FB] min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_20px_50px_-24px_rgba(13,30,86,0.3)] w-full max-w-2xl overflow-hidden">
        {/* Progress bar */}
        <div className="h-2 bg-slate-100">
          <div
            className="h-full bg-[#0D1E56] transition-all"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>

        <div className="p-8">
          {/* Step indicators */}
          <div className="flex justify-between mb-8">
            <div className="flex space-x-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`w-3 h-3 rounded-full ${
                    s <= currentStep ? "bg-[#0D1E56]" : "bg-slate-300"
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-slate-500">
              Step {currentStep} of {totalSteps}
            </div>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="mb-4 p-3 rounded-lg bg-red-100 border border-red-300 text-red-700 text-sm">
              {errorMessage}
            </div>
          )}

          {/* Step 1: Account */}
          {currentStep === 1 && (
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0D1E56] mb-2">
                Create your account
              </h2>
              <p className="text-slate-600 mb-6">
                No payment right now. Set up your organization in minutes.
              </p>

              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full mb-4 px-4 py-2 border border-slate-200 rounded-xl"
              />

              <label className="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full mb-2 px-4 py-2 border border-slate-200 rounded-xl"
              />

              <div className="h-1 bg-slate-200 rounded-full mb-1">
                <div
                  className="h-1 rounded-full"
                  style={{ width: `${strength}%`, backgroundColor: color }}
                />
              </div>
              <p className="text-xs" style={{ color }}>
                {label}
              </p>
            </div>
          )}

          {/* Step 2: Admin profile */}
          {currentStep === 2 && (
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0D1E56] mb-2">
                Admin profile
              </h2>
              <p className="text-slate-600 mb-6">
                Complete your administrator profile
              </p>

              <label className="block text-sm font-medium text-slate-700 mb-1">
                Full name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full name"
                className="w-full mb-4 px-4 py-2 border border-slate-200 rounded-xl"
              />

              <label className="block text-sm font-medium text-slate-700 mb-1">
                Phone number (optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+44 1234 567890"
                className="w-full mb-4 px-4 py-2 border border-slate-200 rounded-xl"
              />

              <label className="block text-sm font-medium text-slate-700 mb-1">
                Timezone
              </label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full mb-4 px-4 py-2 border border-slate-200 rounded-xl"
              >
                <option value="">Select timezone</option>
                <option value="est">Eastern Time (ET)</option>
                <option value="cst">Central Time (CT)</option>
                <option value="mst">Mountain Time (MT)</option>
                <option value="pst">Pacific Time (PT)</option>
                <option value="akst">Alaska Time (AKT)</option>
                <option value="hst">Hawaii-Aleutian Time (HT)</option>
              </select>

              <label className="block text-sm font-medium text-slate-700 mb-1">
                Preferred language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full mb-4 px-4 py-2 border border-slate-200 rounded-xl"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="jp">Japanese</option>
              </select>
            </div>
          )}

          {/* Step 3: Company info */}
          {currentStep === 3 && (
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0D1E56] mb-2">
                Company information
              </h2>
              <p className="text-slate-600 mb-6">
                Tell us about your organization
              </p>

              {/* Company name */}
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Company name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => {
                  setCompanyName(e.target.value);

                  if (!companySlug) {
                    const generated = e.target.value
                      .toLowerCase()
                      .trim()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/(^-|-$)+/g, "");
                    setCompanySlug(generated);
                  }
                }}
                className="w-full mb-4 px-4 py-2 border border-slate-200 rounded-xl"
                placeholder="Your Company Inc."
              />

              {/* Slug input */}
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Company URL slug
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-slate-300 bg-slate-50 text-slate-500">
                  https://www.cybercareerpaths.co/
                </span>
                <input
                  type="text"
                  value={companySlug}
                  onChange={(e) => {
                    const sanitized = e.target.value
                      .toLowerCase()
                      .trim()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/(^-|-$)+/g, "");
                    setCompanySlug(sanitized);
                  }}
                  className={`w-full py-2 border ${
                    slugAvailable === false
                      ? "border-red-500"
                      : "border-slate-300"
                  } rounded-r-lg focus:outline-none focus:ring-4 focus:ring-[#0D1E56]/10 focus:border-[#0D1E56]`}
                  placeholder="your-company"
                />
              </div>

              {/* Availability feedback */}
              <div className="mt-1 text-xs">
                {checking && (
                  <p className="text-slate-500">Checking availability…</p>
                )}
                {slugAvailable === true && (
                  <p className="text-green-600">✅ Slug is available</p>
                )}
                {slugAvailable === false && (
                  <p className="text-red-600">❌ Slug already taken</p>
                )}
              </div>

              <label className="block text-sm font-medium text-slate-700 mb-1 mt-4">
                Website (optional)
              </label>
              <input
                type="url"
                value={website_url}
                onChange={(e) => setWebsite_url(e.target.value)}
                className="w-full mb-4 px-4 py-2 border border-slate-200 rounded-xl"
                placeholder="https://yourcompany.com"
              />

              <label className="block text-sm font-medium text-slate-700 mb-1">
                Industry (optional)
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full mb-4 px-4 py-2 border border-slate-200 rounded-xl"
              >
                <option value="">Select industry</option>
                <option value="finance">Finance</option>
                <option value="healthcare">Healthcare</option>
                <option value="technology">Technology</option>
                <option value="education">Education</option>
                <option value="government">Government</option>
                <option value="other">Other</option>
              </select>
            </div>
          )}

          {/* Step 4: Review & Finish */}
          {currentStep === 4 && (
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0D1E56] mb-2">
                Review & finish
              </h2>
              <p className="text-slate-600 mb-6">
                Confirm your information and complete setup
              </p>

              <div className="bg-slate-50 p-4 rounded-lg mb-6">
                <h3 className="font-medium text-slate-700 mb-3">
                  Account information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500">Email</p>
                    <p className="font-medium">{email || "—"}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Password</p>
                    <p className="font-medium">{password ? "••••••••" : "—"}</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg mb-6">
                <h3 className="font-medium text-slate-700 mb-3">
                  Administrator profile
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500">Full name</p>
                    <p className="font-medium">{fullName || "—"}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Phone</p>
                    <p className="font-medium">{phone || "—"}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Timezone</p>
                    <p className="font-medium">{timezone || "—"}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Language</p>
                    <p className="font-medium">{language || "—"}</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg mb-6">
                <h3 className="font-medium text-slate-700 mb-3">
                  Company information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-slate-500">Company name</p>
                    <p className="font-medium">{companyName || "—"}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">URL slug</p>
                    <p className="font-medium">
                      https://www.cybercareerpaths.co/{companySlug || "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Website</p>
                    <p className="font-medium">{website_url || "—"}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Industry</p>
                    <p className="font-medium">{industry || "—"}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start mb-6">
                <input
                  type="checkbox"
                  id="confirm-tos"
                  checked={confirmTos}
                  onChange={(e) => setConfirmTos(e.target.checked)}
                  className="mt-1 mr-2"
                />
                <label className="text-sm text-slate-600" htmlFor="confirm-tos">
                  I confirm that all information is correct and agree to the
                  Terms of Service
                </label>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              className={`px-5 py-2 text-slate-600 font-medium rounded-lg ${
                currentStep === 1 ? "invisible" : ""
              }`}
            >
              Back
            </button>

            <button
              onClick={nextStep}
              disabled={loading}
              className="px-5 py-2 bg-[#0D1E56] text-white font-medium rounded-xl hover:bg-[#162B70] transition-colors disabled:opacity-50"
            >
              {loading
                ? "Processing..."
                : currentStep === totalSteps
                ? "Complete Setup"
                : "Continue"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
