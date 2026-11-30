import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | Cyber Career Paths Finder",
};

// Shown for any URL that doesn't match a page (and for notFound() calls).
export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-10">
        <p className="text-sm font-semibold tracking-widest text-[#9FB8CF] uppercase">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[#0C1E56]">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-slate-600">
          The link may be mistyped, or the page may have moved. If someone sent
          you a company assessment link, check it with them.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 rounded-lg bg-[#0C1E56] text-white font-semibold hover:bg-[#0C1E56]/90 transition-colors"
          >
            Go to homepage
          </Link>
          <Link
            href="/assessment"
            className="px-6 py-3 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
          >
            Take the career assessment
          </Link>
        </div>
      </div>
    </main>
  );
}
