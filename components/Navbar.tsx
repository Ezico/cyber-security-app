// components/Navbar.tsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CallUsButton from "./CallUsButton";

// Pages that render their own header, so the site navbar is hidden there.
const HIDDEN_ON = ["/matching-single", "/dashboard", "/admin"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  if (HIDDEN_ON.some((p) => pathname === p || pathname?.startsWith(p + "/"))) {
    return null;
  }

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img src="/logo.jpg" alt="Logo" className="h-16 w-16" />
            <span className="font-bold text-lg">Cyber Career Paths Finder</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center ">
            {/* <Link href="/admin" className="hover:text-blue-400">
              Admin
            </Link>
            <Link href="/admin/jobs" className="hover:text-blue-400">
              Jobs
            </Link> */}
            <Link href="/" className="hover:text-blue-400">
              Home
            </Link>
            <Link href="/assessment" className="hover:text-blue-400">
              Assessment
            </Link>
            <CallUsButton
              className="w-full bg-[#0C1E56] hover:bg-[#0C1E56]/90 text-[#ffffff] font-bold py-4 rounded-xl"
              title={"Get Started"}
              link={"/auth/sign-in"}
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 py-9 space-y-9">
          {/* <Link href="/admin" className="block hover:text-blue-400">
            Admin
          </Link>
          <Link href="/admin/jobs" className="block hover:text-blue-400">
            Jobs
          </Link> */}
          <Link href="/" className="block hover:text-blue-400">
            Home
          </Link>
          <Link href="/assessment" className="block hover:text-blue-400">
            Assessment
          </Link>
          <br />
          <br />
          <CallUsButton
            title={"Need help? give us a call"}
            link={"https://cybercareerpaths.as.me/"}
          />
        </div>
      )}
    </nav>
  );
}
