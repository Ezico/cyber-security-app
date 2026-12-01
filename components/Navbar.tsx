// components/Navbar.tsx
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Phone } from "lucide-react";

// Pages that render their own header, so the site navbar is hidden there.
const HIDDEN_ON = ["/matching-single", "/dashboard", "/admin"];

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Career paths" },
  { href: "/interview-prep", label: "Interview prep" },
];

const BOOKING_URL = "https://cybercareerpaths.as.me/";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setIsOpen(false), [pathname]);

  if (HIDDEN_ON.some((p) => pathname === p || pathname?.startsWith(p + "/"))) {
    return null;
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(href + "/");

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/logo.jpg" alt="" className="h-9 w-9 rounded-xl object-cover ring-1 ring-slate-200" />
          <span className="font-display text-[17px] font-bold text-[#0D1E56]">Cyber Career Paths</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(l.href) ? "text-[#0D1E56] bg-slate-100" : "text-slate-600 hover:text-[#0D1E56]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/auth/sign-in"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#0D1E56]"
          >
            For companies
          </Link>
          <Link
            href="/categories"
            className="group inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#0D1E56] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#162B70]"
          >
            Take the assessment
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-xl text-[#0D1E56] hover:bg-slate-100 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-6 pt-3 md:hidden">
          <div className="space-y-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-xl px-3 py-3 text-base font-medium ${
                  isActive(l.href) ? "bg-slate-100 text-[#0D1E56]" : "text-slate-700"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/auth/sign-in" className="block rounded-xl px-3 py-3 text-base font-medium text-slate-700">
              For companies
            </Link>
          </div>
          <div className="mt-4 grid gap-2">
            <Link
              href="/categories"
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-[#0D1E56] font-semibold text-white"
            >
              Take the assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={BOOKING_URL}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 font-semibold text-[#0D1E56]"
            >
              <Phone className="h-4 w-4" /> Talk to an expert
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
