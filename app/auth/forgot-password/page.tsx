"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import { supabaseAdmin } from "@/utils/supabase";

export default function ForgotPasswordContent() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabaseAdmin.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });

      if (error) throw error;

      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-[#F7F9FB] min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-xl card-shadow w-full max-w-md overflow-hidden fade-in">
          <div className="p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>

            <h1 className="font-display text-2xl font-extrabold text-[#0D1E56] mb-4">
              Check Your Email
            </h1>

            <p className="text-slate-600 mb-6">
              We've sent a password reset link to <strong>{email}</strong>.
              Click the link in the email to reset your password.
            </p>

            <div className="space-y-3">
              <button
                onClick={() => router.push("/auth/sign-in")}
                className="w-full py-3 px-4 bg-[#0D1E56] text-white rounded-lg font-medium hover:bg-[#162B70] transition-colors"
              >
                Back to Login
              </button>

              <button
                onClick={() => {
                  setSuccess(false);
                  setEmail("");
                }}
                className="w-full py-3 px-4 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
              >
                Send Another Link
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
              <Mail className="h-6 w-6 text-white" />
            </div>
          </div>

          {/* Header */}
          <h1 className="font-display text-2xl font-extrabold text-center text-[#0D1E56] mb-2">
            Forgot your password?
          </h1>
          <p className="text-slate-600 text-center mb-6">
            Enter your email address and we'll send you a link to reset your
            password.
          </p>

          {/* Reset Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#0D1E56]/10 focus:border-[#0D1E56]"
                  placeholder="Enter your email"
                  required
                />
                <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !email}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0D1E56] ${
                email && !loading
                  ? "bg-[#0D1E56] text-white hover:bg-[#162B70]"
                  : "bg-slate-300 text-slate-500 cursor-not-allowed"
              }`}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          {/* Back to login */}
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
