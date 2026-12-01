"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Gauge,
  Building2,
  ListChecks,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { signOut } from "@/utils/logout";
import { BrandProvider, type Brand, tint, onColor } from "./brand";

// Platform colours for the super-admin area.
export const PLATFORM_BRAND: Brand = {
  name: "Cyber Career Paths",
  slug: "",
  logoUrl: null,
  primary: "#0D1E56",
  secondary: "#9FB8CF",
};

const NAV = [
  { name: "Overview", href: "/admin", icon: Gauge, exact: true },
  { name: "Companies", href: "/admin/companies", icon: Building2 },
  { name: "Question bank", href: "/admin/questions", icon: ListChecks },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const brand = PLATFORM_BRAND;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href || pathname === href + "/" : pathname.startsWith(href);

  const current = NAV.find((n) => isActive(n.href, n.exact)) ?? NAV[0];

  const logout = async () => {
    setLoggingOut(true);
    try {
      await signOut();
    } catch {
      setLoggingOut(false);
    }
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="flex items-center gap-3 px-2">
        <img
          src="/logo.jpg"
          alt=""
          className="h-11 w-11 rounded-2xl object-cover ring-1 ring-slate-200"
        />
        <div className="min-w-0">
          <p className="dash-display font-bold text-slate-900 leading-tight">
            Cyber Career Paths
          </p>
          <span
            className="mt-0.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
            style={{ background: tint(brand.primary, 0.12), color: brand.primary }}
          >
            <ShieldCheck className="h-3 w-3" /> Super admin
          </span>
        </div>
      </Link>

      <nav className="mt-8 space-y-1.5">
        {NAV.map(({ name, href, icon: Icon, exact }) => {
          const active = isActive(href, exact);
          return (
            <Link
              key={name}
              href={href}
              className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-all"
              style={
                active
                  ? { background: tint(brand.primary, 0.12), color: brand.primary }
                  : undefined
              }
            >
              <span
                className={`grid h-9 w-9 place-items-center rounded-xl transition-all ${
                  active
                    ? "shadow-sm"
                    : "text-slate-500 group-hover:bg-slate-100 group-hover:text-slate-800"
                }`}
                style={
                  active
                    ? {
                        background: `linear-gradient(135deg, ${brand.primary}, ${brand.secondary})`,
                        color: onColor(brand.primary),
                      }
                    : undefined
                }
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
              </span>
              <span className={active ? "" : "text-slate-600 group-hover:text-slate-900"}>
                {name}
              </span>
            </Link>
          );
        })}
      </nav>

      <div
        className="mt-auto rounded-3xl p-4"
        style={{
          background: `linear-gradient(135deg, ${tint(brand.primary, 0.12)}, ${tint(
            brand.secondary,
            0.2
          )})`,
        }}
      >
        <p className="text-2xl">🛰️</p>
        <p className="dash-display mt-1 font-bold text-slate-900 text-sm">Mission control</p>
        <p className="text-xs text-slate-600 mt-1">
          You can see and change every company. Tread carefully.
        </p>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-bold shadow-sm hover:-translate-y-px transition-transform"
          style={{ color: brand.primary }}
        >
          Open public site <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <button
        onClick={logout}
        disabled={loggingOut}
        className="mt-4 flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors disabled:opacity-60"
      >
        <span className="grid h-9 w-9 place-items-center rounded-xl">
          {loggingOut ? (
            <span className="h-4 w-4 rounded-full border-2 border-slate-300 border-t-slate-600 animate-spin" />
          ) : (
            <LogOut className="h-[18px] w-[18px]" strokeWidth={2.2} />
          )}
        </span>
        {loggingOut ? "Signing out…" : "Sign out"}
      </button>
    </div>
  );

  const CurrentIcon = current.icon;

  return (
    <BrandProvider value={brand}>
      <div className="min-h-screen bg-[#F6F6FB] text-slate-800 lg:flex">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 h-72"
          style={{
            background: `radial-gradient(60% 100% at 15% 0%, ${tint(
              brand.primary,
              0.12
            )}, transparent 70%), radial-gradient(40% 80% at 90% 0%, ${tint(
              brand.secondary,
              0.2
            )}, transparent 70%)`,
          }}
        />

        <aside className="hidden lg:block sticky top-0 h-screen w-72 shrink-0 p-4 z-10">
          <div className="h-full rounded-[2rem] bg-white/80 backdrop-blur border border-white shadow-[0_8px_30px_-12px_rgba(15,23,42,0.15)] p-5">
            {sidebar}
          </div>
        </aside>

        {open && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div
              className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <div className="absolute inset-y-0 left-0 w-[85%] max-w-xs bg-white p-5 shadow-2xl rounded-r-[2rem]">
              <button
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 rounded-xl p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
              {sidebar}
            </div>
          </div>
        )}

        <div className="relative z-10 flex-1 min-w-0">
          <header className="sticky top-0 z-20 px-4 sm:px-8 pt-4">
            <div className="flex items-center justify-between rounded-3xl bg-white/70 backdrop-blur border border-white px-4 py-3 shadow-sm">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => setOpen(true)}
                  className="lg:hidden rounded-xl p-2 text-slate-600 hover:bg-slate-100"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
                <span
                  className="hidden sm:grid h-8 w-8 place-items-center rounded-xl"
                  style={{ background: tint(brand.primary, 0.12), color: brand.primary }}
                >
                  <CurrentIcon className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <p className="dash-display font-bold text-slate-900 truncate">{current.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-sm text-slate-500">Super admin</span>
                <div
                  className="h-9 w-9 rounded-full grid place-items-center text-xs font-bold ring-4 ring-white"
                  style={{
                    background: `linear-gradient(135deg, ${brand.primary}, ${brand.secondary})`,
                    color: "#fff",
                  }}
                >
                  SA
                </div>
              </div>
            </div>
          </header>

          <main className="px-4 sm:px-8 py-6">{children}</main>
        </div>
      </div>
    </BrandProvider>
  );
}
