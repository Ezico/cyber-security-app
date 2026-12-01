"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { createAdminClient } from "@/utils/supabaseAdmin";

export default function LoginForm() {
  const supabase = createAdminClient();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const successParam = searchParams.get("success");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      // 1️⃣ Authenticate with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      const authUser = data.user;
      if (!authUser) {
        setErrorMsg("No user found. Please try again.");
        setLoading(false);
        return;
      }

      // ✅ Fetch user and their company slug
      const { data: userRow, error: profileError } = await supabase
        .from("users")
        .select("id,company_slug, full_name, role, company_id")
        .eq("id", authUser.id)
        .single();

      if (profileError || !userRow) {
        setErrorMsg("Unable to load your profile. Please contact support.");
        setLoading(false);
        return;
      }

      if (data?.session) {
        // send tokens to the server to set HttpOnly cookies
        await fetch("/api/auth/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
            expires_at: data.session.expires_at,
          }),
        });
      }

      // 3️⃣ Redirect based on role
      if (userRow.role === "super_admin") {
        router.push("/admin");
      } else if (userRow.role === "company_admin") {
        router.push(`/dashboard/${userRow?.company_slug}`);
      } else {
        setErrorMsg("Unauthorized role. Contact support.");
        router.push(`/unauthorized`);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F9FB] min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_20px_50px_-24px_rgba(13,30,86,0.3)] w-full max-w-md overflow-hidden fade-in">
        <div className="p-8">
          {/* Header */}
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#0D1E56] flex items-center justify-center">
              <Lock className="h-6 w-6 text-white" />
            </div>
          </div>

          <h1 className="font-display text-2xl font-extrabold text-center text-[#0D1E56] mb-2">
            Welcome back
          </h1>
          <p className="text-slate-600 text-center mb-6">
            Sign in to your Cyber Career Paths Finder account
          </p>

          {/* Success banner */}
          {successParam && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
              🎉 Registration successful. Please log in with your new account.
            </div>
          )}

          {/* Error banner */}
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {errorMsg}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute inset-y-0 left-3 w-5 h-5 text-slate-400 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#0D1E56]/10 focus:border-[#0D1E56]"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute inset-y-0 left-3 w-5 h-5 text-slate-400 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#0D1E56]/10 focus:border-[#0D1E56]"
                  placeholder="••••••••"
                  required
                />
                <div
                  className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-slate-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded border-slate-300" />
                <span className="text-sm text-slate-600">Remember me</span>
              </label>
              <a
                href="/auth/forgot-password"
                className="text-sm text-[#0D1E56] hover:underline"
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-[#0D1E56] text-white font-medium rounded-xl hover:bg-[#162B70] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0D1E56]"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {/* Sign up link */}
          <div className="mt-6 text-center">
            <p className="text-slate-600">
              Don't have an account?{" "}
              <a
                href="/auth/onboarding"
                className="text-[#0D1E56] font-medium hover:underline"
              >
                Sign up
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 py-4 px-8 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500">
              © 2023 Cyber Career Paths Finder. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-xs text-slate-500 hover:text-slate-700">
                Terms
              </a>
              <a href="#" className="text-xs text-slate-500 hover:text-slate-700">
                Privacy
              </a>
              <a href="#" className="text-xs text-slate-500 hover:text-slate-700">
                Security
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
