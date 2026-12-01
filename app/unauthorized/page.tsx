// app/unauthorized/page.tsx
import Link from "next/link";
import { FaLock, FaHome, FaUserShield, FaBuilding } from "react-icons/fa";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FaLock className="h-8 w-8 text-red-600" />
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">Access Denied</h1>

        <p className="text-slate-600 mb-6">
          You don't have the required permissions to access this area. Please
          contact your administrator if you believe this is an error.
        </p>

        <div className="grid grid-cols-1 gap-3 mb-6">
          <div className="flex items-center justify-center text-sm text-slate-500">
            <FaUserShield className="mr-2" />
            Super Admins can access the Admin area
          </div>
          <div className="flex items-center justify-center text-sm text-slate-500">
            <FaBuilding className="mr-2" />
            Company Admins can access the Dashboard area
          </div>
        </div>

        <div className="space-y-3">
          <Link
            href="/"
            className="w-full bg-[#0D1E56] text-white py-3 px-4 rounded-xl hover:bg-[#162B70] transition-colors flex items-center justify-center"
          >
            <FaHome className="mr-2" />
            Go to Homepage
          </Link>

          <Link
            href="/auth/sign-in"
            className="w-full border border-slate-300 text-slate-700 py-3 px-4 rounded-lg hover:bg-slate-50 transition-colors inline-block"
          >
            Sign in with different account
          </Link>
        </div>
      </div>
    </div>
  );
}
