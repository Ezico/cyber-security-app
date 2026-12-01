"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  Settings,
  CreditCard,
  LogOut,
  Menu,
  X,
  Sparkles,
  ExternalLink,
  DoorOpen,
} from "lucide-react";
import { signOut } from "@/utils/logout";
import { BrandProvider, type Brand, tint, onColor, initials } from "./brand";

const NAV = [
  { name: "Overview", path: "", icon: LayoutDashboard },
  { name: "Students", path: "/students", icon: GraduationCap },
  { name: "Settings", path: "/settings", icon: Settings },
  { name: "Billing", path: "/billing", icon: CreditCard },
];

export default function DashboardShell({
  children,
  brand,
}: {
  children: React.ReactNode;
  brand: Brand; // loaded on the server by the dashboard layout
}) {
  const pathname = usePathname();
  const router = useRouter();
  const slug = brand.slug || (pathname.split("/").filter(Boolean)[1] ?? "");
  const base = `/dashboard/${slug}`;

  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [reopening, setReopening] = useState(false);

  const reopen = async () => {
    setReopening(true);
    try {
      const res = await fetch(`/api/company/${encodeURIComponent(slug)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ action: "reopen" }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error);
      router.refresh();
    } catch (e) {
      console.error("Reopen failed:", e);
      alert("Couldn't reopen your account. Please try again.");
    } finally {
      setReopening(false);
    }
  };

  // Close the mobile drawer on navigation.
  useEffect(() => setOpen(false), [pathname]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await signOut();
    } catch (e) {
      console.error("Logout failed:", e);
      setLoggingOut(false);
    }
  };

  const isActive = (path: string) =>
    path === "" ? pathname === base : pathname.startsWith(base + path);

  const current = NAV.find((n) => isActive(n.path)) ?? NAV[0];

  const sidebar = (
    <div className="flex h-full flex-col">
      {/* Company identity */}
      <div className="flex items-center gap-3 px-2">
        {brand.logoUrl ? (
          <img
            src={brand.logoUrl}
            alt=""
            className="h-11 w-11 rounded-2xl object-cover bg-white ring-1 ring-slate-200"
          />
        ) : (
          <div
            className="h-11 w-11 rounded-2xl grid place-items-center font-bold dash-display"
            style={{ background: brand.primary, color: onColor(brand.primary) }}
          >
            {initials(brand.name)}
          </div>
        )}
        <div className="min-w-0">
          <p className="dash-display font-bold text-slate-900 truncate">
            {brand.name}
          </p>
          <p className="text-xs text-slate-500">Company dashboard</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-8 space-y-1.5">
        {NAV.map(({ name, path, icon: Icon }) => {
          const active = isActive(path);
          return (
            <Link
              key={name}
              href={base + path}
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
                    ? { background: brand.primary, color: onColor(brand.primary) }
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

      {/* Portal promo */}
      <div
        className="mt-auto rounded-3xl p-4 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${tint(brand.primary, 0.14)}, ${tint(
            brand.secondary,
            0.22
          )})`,
        }}
      >
        <Sparkles
          className="absolute -right-2 -top-2 h-16 w-16 opacity-20"
          style={{ color: brand.primary }}
        />
        <p className="dash-display font-bold text-slate-900 text-sm">
          Your student portal
        </p>
        <p className="text-xs text-slate-600 mt-1">
          Preview what students see when they open your link.
        </p>
        <a
          href={`/c/${slug}/assessment`}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold rounded-xl px-3 py-2 bg-white shadow-sm hover:-translate-y-px transition-transform"
          style={{ color: brand.primary }}
        >
          Open portal <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <button
        onClick={handleLogout}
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

  return (
    <BrandProvider value={brand}>
      <div className="min-h-screen bg-[#F7F7FB] text-slate-800 lg:flex">
        {/* Soft brand glow behind everything */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 h-72 -z-0"
          style={{
            background: `radial-gradient(60% 100% at 20% 0%, ${tint(
              brand.primary,
              0.1
            )}, transparent 70%), radial-gradient(40% 80% at 90% 0%, ${tint(
              brand.secondary,
              0.18
            )}, transparent 70%)`,
          }}
        />

        {/* Desktop sidebar */}
        <aside className="hidden lg:block sticky top-0 h-screen w-72 shrink-0 p-4 z-10">
          <div className="h-full rounded-[2rem] bg-white/80 backdrop-blur border border-white shadow-[0_8px_30px_-12px_rgba(15,23,42,0.15)] p-5">
            {sidebar}
          </div>
        </aside>

        {/* Mobile drawer */}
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
          {/* Top bar */}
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
                  <current.icon className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <p className="dash-display font-bold text-slate-900 truncate">
                  {current.name}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-sm text-slate-500">
                  Company admin
                </span>
                <div
                  className="h-9 w-9 rounded-full grid place-items-center text-xs font-bold ring-4 ring-white"
                  style={{ background: brand.primary, color: onColor(brand.primary) }}
                >
                  {initials(brand.name)}
                </div>
              </div>
            </div>
          </header>

          {brand.closedAt && (
            <div className="px-4 sm:px-8 pt-4">
              <div className="mx-auto max-w-6xl flex flex-col sm:flex-row sm:items-center gap-3 rounded-3xl bg-amber-50 border border-amber-100 px-5 py-4">
                <DoorOpen className="h-6 w-6 text-amber-600 shrink-0" />
                <div className="flex-1 text-sm text-amber-900">
                  <p className="font-bold">Your account is closed</p>
                  <p className="text-amber-800/80">
                    Your student portal is offline and your plan won't renew. All your
                    data is still here. Reopen any time.
                  </p>
                </div>
                <button
                  onClick={reopen}
                  disabled={reopening}
                  className="h-10 rounded-2xl bg-amber-500 px-4 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
                >
                  {reopening ? "Reopening…" : "Reopen account"}
                </button>
              </div>
            </div>
          )}

          <main className="px-4 sm:px-8 py-6">{children}</main>
        </div>
      </div>
    </BrandProvider>
  );
}
