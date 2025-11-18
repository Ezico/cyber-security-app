"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  FaHome,
  FaUsers,
  FaCog,
  FaCreditCard,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaChevronRight,
} from "react-icons/fa";
import { signOut } from "@/utils/logout";
import "./assessment-styles.css";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const pathname = usePathname();

  // Extract slug from URL
  const getSlugFromPathname = () => {
    const segments = pathname.split("/").filter((segment) => segment);
    return segments[1];
  };

  const slug = getSlugFromPathname();

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setSidebarOpen(false);
      }
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => {
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [pathname, isMobile]);

  // Logout handler
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await signOut();
      // The redirect happens in the signOut function
    } catch (error) {
      console.error("Logout failed:", error);
      setIsLoggingOut(false);
      // Optional: Show error message to user
    }
  };

  // Generate breadcrumb from pathname
  const generateBreadcrumbs = () => {
    const paths = pathname.split("/").filter((path) => path);
    const breadcrumbs = [];

    breadcrumbs.push({
      name: "Dashboard",
      href: `/dashboard/${slug}`,
      current: pathname === `/dashboard/${slug}`,
    });

    let currentPath = "";
    paths.forEach((path, index) => {
      if (path !== "dashboard" && path !== slug) {
        currentPath += `/${path}`;
        breadcrumbs.push({
          name: path.charAt(0).toUpperCase() + path.slice(1).replace("-", " "),
          href: `/dashboard/${slug}${currentPath}`,
          current: index === paths.length - 1,
        });
      }
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Dynamic navigation with slug
  const navigation = [
    { name: "Dashboard", href: `/dashboard/${slug}`, icon: FaHome },
    { name: "Students", href: `/dashboard/${slug}/students`, icon: FaUsers },
    { name: "Settings", href: `/dashboard/${slug}/settings`, icon: FaCog },
    { name: "Billing", href: `/dashboard/${slug}/billing`, icon: FaCreditCard },
    {
      name: "Logout",
      href: "#",
      icon: FaSignOutAlt,
      onClick: handleLogout,
      disabled: isLoggingOut,
    },
  ];

  // Function to check if a link is active
  const isLinkActive = (href: string) => {
    if (href === `/dashboard/${slug}`) {
      return pathname === `/dashboard/${slug}`;
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="lg:flex h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && isMobile && (
        <div
          className="fixed inset-0 bg-primary bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 bg-primary lg:justify-center">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/logo.jpg" alt="Logo" className="h-16 w-16" />
            <span className="font-bold text-white text-lg">
              Cyber Career Paths Finder
            </span>
          </Link>

          {/* Close button for mobile */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-white hover:bg-primary-dark"
          >
            <FaTimes className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4 space-y-2">
          <p className="text-xs uppercase text-gray-500 tracking-wider pl-3 mb-2">
            Main
          </p>

          {navigation.slice(0, 2).map((item) => {
            const Icon = item.icon;
            const isActive = isLinkActive(item.href);

            return (
              <a
                key={item.name}
                href={item.href}
                className={`nav-item flex items-center px-4 py-3 rounded-lg transition-colors ${
                  isActive ? "active" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="ml-3">{item.name}</span>
              </a>
            );
          })}

          <div className="mt-8">
            <p className="text-xs uppercase text-gray-500 tracking-wider pl-3 mb-2">
              Settings
            </p>

            {navigation.slice(2).map((item) => {
              const Icon = item.icon;
              const isActive = isLinkActive(item.href);

              // Special handling for logout button
              if (item.name === "Logout") {
                return (
                  <button
                    key={item.name}
                    onClick={item.onClick}
                    disabled={item.disabled}
                    className={`nav-item flex items-center px-4 py-3 rounded-lg transition-colors w-full text-left ${
                      item.disabled
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="ml-3">
                      {isLoggingOut ? "Logging out..." : item.name}
                    </span>
                    {isLoggingOut && (
                      <div className="ml-auto w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
                    )}
                  </button>
                );
              }

              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`nav-item flex items-center px-4 py-3 rounded-lg transition-colors ${
                    isActive ? "active" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="ml-3">{item.name}</span>
                </a>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* Topbar */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            {/* Left side - Hamburger and Breadcrumb */}
            <div className="flex items-center">
              {/* Hamburger menu for mobile */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 mr-3"
              >
                <FaBars className="h-5 w-5" />
              </button>

              {/* Breadcrumb */}
              <nav className="flex" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-2">
                  {breadcrumbs.map((breadcrumb, index) => (
                    <li key={breadcrumb.name} className="flex items-center">
                      {index > 0 && (
                        <FaChevronRight className="h-4 w-4 text-gray-400 mx-2" />
                      )}
                      <a
                        href={breadcrumb.href}
                        className={`text-sm font-medium ${
                          breadcrumb.current
                            ? "text-primary pointer-events-none"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                        aria-current={breadcrumb.current ? "page" : undefined}
                      >
                        {breadcrumb.name}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
            {/* Right side - User info */}
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                CA
              </div>
              <span className="ml-2 text-gray-700 hidden sm:block">
                Company Admin
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
