"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  ArrowLeft,
} from "lucide-react";
import { supabaseAdmin } from "@/utils/supabase";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const accessToken = searchParams.get("access_token"); // from Supabase reset email

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // ✅ Password requirement checks
  const passwordChecks = {
    length: newPassword.length >= 10,
    uppercase: /[A-Z]/.test(newPassword),
    number: /\d/.test(newPassword),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword),
  };

  const allValid =
    Object.values(passwordChecks).every(Boolean) &&
    newPassword === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allValid) return;

    setLoading(true);
    setFeedback(null);

    const { error } = await supabaseAdmin.auth.updateUser(
      { password: newPassword },
      { access_token: accessToken || undefined }
    );

    setLoading(false);

    if (error) {
      setFeedback(error.message);
    } else {
      router.push("/auth/sign-in?success=reset");
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-xl card-shadow w-full max-w-md overflow-hidden fade-in">
        <div className="p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
              <Lock className="h-6 w-6 text-white" />
            </div>
          </div>

          {/* Header */}
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
            Create new password
          </h1>
          <p className="text-gray-600 text-center mb-6">
            Your new password must meet the requirements below.
          </p>

          {/* Reset Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="••••••••"
                  required
                />
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="••••••••"
                  required
                />
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showConfirm ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {confirmPassword && (
                <p
                  className={`text-xs mt-1 flex items-center ${
                    newPassword === confirmPassword
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {newPassword === confirmPassword ? (
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                  ) : (
                    <XCircle className="h-4 w-4 mr-1" />
                  )}
                  {newPassword === confirmPassword
                    ? "Passwords match"
                    : "Passwords do not match"}
                </p>
              )}
            </div>

            {/* Password Requirements */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-2">
                Password requirements:
              </p>
              <ul className="text-xs space-y-1">
                <li
                  className={`flex items-center ${
                    passwordChecks.length ? "text-green-600" : "text-gray-400"
                  }`}
                >
                  {passwordChecks.length ? (
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                  ) : (
                    <XCircle className="h-4 w-4 mr-1" />
                  )}
                  Minimum 10 characters
                </li>
                <li
                  className={`flex items-center ${
                    passwordChecks.uppercase
                      ? "text-green-600"
                      : "text-gray-400"
                  }`}
                >
                  {passwordChecks.uppercase ? (
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                  ) : (
                    <XCircle className="h-4 w-4 mr-1" />
                  )}
                  At least one uppercase letter
                </li>
                <li
                  className={`flex items-center ${
                    passwordChecks.number ? "text-green-600" : "text-gray-400"
                  }`}
                >
                  {passwordChecks.number ? (
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                  ) : (
                    <XCircle className="h-4 w-4 mr-1" />
                  )}
                  At least one number
                </li>
                <li
                  className={`flex items-center ${
                    passwordChecks.special ? "text-green-600" : "text-gray-400"
                  }`}
                >
                  {passwordChecks.special ? (
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                  ) : (
                    <XCircle className="h-4 w-4 mr-1" />
                  )}
                  At least one special character
                </li>
              </ul>
            </div>

            {/* Error / Feedback */}
            {feedback && (
              <p className="text-red-600 text-sm text-center">{feedback}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={!allValid || loading}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                allValid
                  ? "bg-primary text-white hover:bg-blue-800"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {loading ? "Resetting..." : "Reset password"}
            </button>
          </form>

          {/* Back to login */}
          <div className="mt-6 text-center">
            <button
              onClick={() => router.push("/auth/sign-in")}
              className="text-primary font-medium hover:underline flex items-center justify-center"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back to login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
