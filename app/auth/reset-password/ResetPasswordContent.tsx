"use client";
import { useState, useEffect } from "react";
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

export default function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const accessToken = searchParams.get("access_token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isTokenValid, setIsTokenValid] = useState(true);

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

  // Verify token on component mount
  useEffect(() => {
    const verifyToken = async () => {
      if (!accessToken) {
        setIsTokenValid(false);
        setFeedback(
          "Invalid or expired reset link. Please request a new password reset."
        );
        return;
      }

      try {
        // Set the session using the access token
        const { error } = await supabaseAdmin.auth.setSession({
          access_token: accessToken,
          refresh_token: "", // Refresh token might not be available in reset links
        });

        if (error) {
          console.error("Token validation error:", error);
          setIsTokenValid(false);
          setFeedback(
            "Invalid or expired reset link. Please request a new password reset."
          );
        }
      } catch (error) {
        console.error("Error verifying token:", error);
        setIsTokenValid(false);
        setFeedback("Error validating reset link. Please try again.");
      }
    };

    verifyToken();
  }, [accessToken]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allValid || !isTokenValid) return;

    setLoading(true);
    setFeedback(null);

    try {
      // First ensure we have a valid session
      if (accessToken) {
        const { error: sessionError } = await supabaseAdmin.auth.setSession({
          access_token: accessToken,
          refresh_token: "",
        });

        if (sessionError) {
          throw sessionError;
        }
      }

      // Now update the password
      const { error } = await supabaseAdmin.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        throw error;
      }

      // Success - redirect to login with success message
      router.push("/auth/sign-in?message=Password reset successfully");
    } catch (error: any) {
      console.error("Password reset error:", error);
      setFeedback(
        error.message || "Failed to reset password. Please try again."
      );

      // If it's a session error, mark token as invalid
      if (
        error.message?.includes("session") ||
        error.message?.includes("token")
      ) {
        setIsTokenValid(false);
      }
    } finally {
      setLoading(false);
    }
  };

  // Show invalid token state
  if (!isTokenValid) {
    return (
      <div className="bg-[#F7F9FB] min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-xl card-shadow w-full max-w-md overflow-hidden fade-in">
          <div className="p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>

            <h1 className="font-display text-2xl font-extrabold text-[#0D1E56] mb-4">
              Invalid Reset Link
            </h1>

            <p className="text-slate-600 mb-6">
              {feedback ||
                "This password reset link is invalid or has expired."}
            </p>

            <button
              onClick={() => router.push("/auth/forgot-password")}
              className="w-full py-3 px-4 bg-[#0D1E56] text-white rounded-lg font-medium hover:bg-[#162B70] transition-colors"
            >
              Request New Reset Link
            </button>

            <div className="mt-6 text-center">
              <button
                onClick={() => router.push("/auth/sign-in")}
                className="text-[#0D1E56] font-medium hover:underline flex items-center justify-center"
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

  return (
    <div className="bg-[#F7F9FB] min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-xl card-shadow w-full max-w-md overflow-hidden fade-in">
        <div className="p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#0D1E56] flex items-center justify-center">
              <Lock className="h-6 w-6 text-white" />
            </div>
          </div>

          {/* Header */}
          <h1 className="font-display text-2xl font-extrabold text-center text-[#0D1E56] mb-2">
            Create new password
          </h1>
          <p className="text-slate-600 text-center mb-6">
            Your new password must meet the requirements below.
          </p>

          {/* Reset Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                New password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#0D1E56]/10 focus:border-[#0D1E56]"
                  placeholder="••••••••"
                  required
                  disabled={!isTokenValid || loading}
                />
                <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400"
                  disabled={!isTokenValid || loading}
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
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#0D1E56]/10 focus:border-[#0D1E56]"
                  placeholder="••••••••"
                  required
                  disabled={!isTokenValid || loading}
                />
                <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-3 text-slate-400"
                  disabled={!isTokenValid || loading}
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
            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-slate-700 mb-2">
                Password requirements:
              </p>
              <ul className="text-xs space-y-1">
                <li
                  className={`flex items-center ${
                    passwordChecks.length ? "text-green-600" : "text-slate-400"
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
                      : "text-slate-400"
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
                    passwordChecks.number ? "text-green-600" : "text-slate-400"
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
                    passwordChecks.special ? "text-green-600" : "text-slate-400"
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
              disabled={!allValid || loading || !isTokenValid}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0D1E56] ${
                allValid && isTokenValid
                  ? "bg-[#0D1E56] text-white hover:bg-[#162B70]"
                  : "bg-slate-300 text-slate-500 cursor-not-allowed"
              }`}
            >
              {loading ? "Resetting..." : "Reset password"}
            </button>
          </form>

          {/* Back to login */}
          <div className="mt-6 text-center">
            <button
              onClick={() => router.push("/auth/sign-in")}
              className="text-[#0D1E56] font-medium hover:underline flex items-center justify-center"
              disabled={loading}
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
