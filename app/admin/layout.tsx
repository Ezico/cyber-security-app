// app/admin/layout.tsx
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex ">
      {/* Sidebar */}
      <div className="sidebar fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-10">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4 bg-primary">
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <span className="ml-2 text-xl font-bold text-white">
              CyberShield
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4 space-y-2">
          <p className="text-xs uppercase text-gray-500 tracking-wider pl-3 mb-2">
            Main
          </p>

          <a
            href="/admin"
            className="nav-item active flex items-center px-4 py-3 text-primary rounded-lg"
          >
            <span className="ml-3">Dashboard</span>
          </a>

          <a
            href="/admin/companies"
            className="nav-item flex items-center px-4 py-3 text-gray-700 rounded-lg"
          >
            <span className="ml-3">Companies</span>
          </a>

          {/* <a
            href="/admin/assessments"
            className="nav-item flex items-center px-4 py-3 text-gray-700 rounded-lg"
          >
            <span className="ml-3">Assessments</span>
          </a>

          <div className="mt-8">
            <p className="text-xs uppercase text-gray-500 tracking-wider pl-3 mb-2">
              Settings
            </p>
            <a
              href="/admin/settings"
              className="nav-item flex items-center px-4 py-3 text-gray-700 rounded-lg"
            >
              <span className="ml-3">Settings</span>
            </a>
            <a
              href="/logout"
              className="nav-item flex items-center px-4 py-3 text-gray-700 rounded-lg"
            >
              <span className="ml-3">Logout</span>
            </a>
          </div> */}
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 flex-1 flex flex-col min-h-screen  bg-gray-50">
        {/* Topbar */}
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between h-16 px-6">
            <h1 className="text-xl font-semibold text-gray-900">
              Dashboard Overview
            </h1>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                SA
              </div>
              <span className="ml-2 text-gray-700">Super Admin</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
