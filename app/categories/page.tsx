import Link from "next/link";
import { ArrowRight, Terminal, Briefcase, Compass } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";

const CATEGORIES = [
  {
    href: "/roles/technical",
    icon: Terminal,
    title: "Technical roles",
    tagline: "Hands-on implementation and defence",
    body: [
      "Implement security controls, monitor systems, respond to incidents and find vulnerabilities in software and networks.",
      "These roles lean on stronger technical skills and working directly with systems, code and security tools.",
    ],
    examples: ["SOC Analyst", "Penetration Tester", "Cloud Security"],
    cta: "Explore technical roles",
    dark: true,
  },
  {
    href: "/roles/non-technical",
    icon: Briefcase,
    title: "Non-technical roles",
    tagline: "Policy, compliance and management",
    body: [
      "Focus on governance, risk management, compliance, security awareness and running security programmes.",
      "These roles use business sense, communication and an understanding of how organisations work.",
    ],
    examples: ["GRC Specialist", "Security Trainer", "Policy Analyst"],
    cta: "Explore non-technical roles",
    dark: false,
  },
];

export default function Categories() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FB] text-slate-900">
      <PageHeader
        eyebrow="Career paths"
        title="Two ways into cybersecurity"
        subtitle="Cybersecurity careers fall broadly into technical and non-technical roles. Both are essential to a complete security strategy, and both are rewarding."
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={`group flex flex-col rounded-3xl p-8 transition-all hover:-translate-y-0.5 ${
                c.dark
                  ? "bg-[#0D1E56] text-white hover:shadow-[0_20px_40px_-20px_rgba(13,30,86,0.6)]"
                  : "border border-slate-200 bg-white hover:border-[#0D1E56]/30 hover:shadow-[0_20px_40px_-24px_rgba(13,30,86,0.35)]"
              }`}
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${
                  c.dark ? "bg-white/10 text-white" : "bg-[#0D1E56]/[0.07] text-[#0D1E56]"
                }`}
              >
                <c.icon className="h-5 w-5" />
              </span>
              <h2 className={`font-display mt-5 text-2xl font-bold ${c.dark ? "" : "text-[#0D1E56]"}`}>{c.title}</h2>
              <p className={`mt-1 text-sm font-semibold ${c.dark ? "text-[#9FB8CF]" : "text-[#5B7A99]"}`}>
                {c.tagline}
              </p>
              <div className={`mt-5 flex-1 space-y-3 leading-relaxed ${c.dark ? "text-white/75" : "text-slate-600"}`}>
                {c.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {c.examples.map((e) => (
                  <span
                    key={e}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      c.dark ? "bg-white/10 text-white/85" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {e}
                  </span>
                ))}
              </div>
              <span
                className={`mt-8 inline-flex items-center gap-2 font-semibold ${c.dark ? "text-white" : "text-[#0D1E56]"}`}
              >
                {c.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#9FB8CF]/30 text-[#0D1E56]">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-[#0D1E56]">Not sure which fits you?</p>
              <p className="text-slate-600">The assessment will match you to the right role.</p>
            </div>
          </div>
          <Link
            href="/assessment"
            className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0D1E56] px-6 font-semibold text-white transition-colors hover:bg-[#162B70] sm:w-auto"
          >
            Take the assessment
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
