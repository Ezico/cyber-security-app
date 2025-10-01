"use client";

import { useState } from "react";
import { Mail, Info, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { createAdminClient } from "@/utils/supabaseAdmin";

export default function ForgotPasswordPage() {
  const supabase = createAdminClient();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/reset-password`,
    });

    if (error) {
      setMessage({ type: "error", text: error.message });
    } else {
      setMessage({
        type: "success",
        text: "If your email exists in our system, you'll receive password reset instructions shortly.",
      });
    }

    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden fade-in">
        <div className="p-8">
          {/* Logo and header */}
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
              <Info className="h-6 w-6 text-white" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
            Reset your password
          </h1>
          <p className="text-gray-600 text-center mb-6">
            Enter your email address and we'll send you a link to reset your
            password.
          </p>

          {/* Forgot password form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-primary text-white font-medium rounded-lg hover:bg-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send reset link"}
            </button>
          </form>

          {/* Success / Error messages */}
          {message && (
            <div
              className={`mt-6 p-4 rounded-lg text-sm ${
                message.type === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Back to login link */}
          <div className="mt-6 text-center">
            <Link
              href="/auth/sign-in"
              className="text-primary font-medium hover:underline flex items-center justify-center"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back to login
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 py-4 px-8 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} CyberShield. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-xs text-gray-500 hover:text-gray-700">
                Terms
              </a>
              <a href="#" className="text-xs text-gray-500 hover:text-gray-700">
                Privacy
              </a>
              <a href="#" className="text-xs text-gray-500 hover:text-gray-700">
                Security
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
