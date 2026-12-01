import Link from "next/link";
import { ArrowRight, Terminal, Users, Sparkles, MessageSquareText, Repeat } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";

const TRACKS = [
  {
    href: "/interview-prep/technical",
    icon: Terminal,
    title: "Technical roles",
    body: "Practise technical questions for roles like SOC Analyst, Penetration Tester, Security Engineer and more.",
    cta: "Prep for a technical role",
    dark: true,
  },
  {
    href: "/interview-prep/non-technical",
    icon: Users,
    title: "Non-technical roles",
    body: "Practise questions for roles like GRC Specialist, Security Awareness Trainer, Policy Analyst and more.",
    cta: "Prep for a non-technical role",
    dark: false,
  },
];

const PERKS = [
  { icon: Sparkles, title: "AI-powered questions", body: "Realistic interview questions tailored to your cybersecurity role." },
  { icon: MessageSquareText, title: "Instant feedback", body: "Immediate feedback on your answers, with suggestions to improve." },
  { icon: Repeat, title: "Practice rounds", body: "Go again as often as you like to build confidence." },
];

export default function InterviewPrep() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FB] text-slate-900">
      <PageHeader
        eyebrow="Interview prep"
        title="Practise for your cybersecurity interview"
        subtitle="AI-powered practice sessions tailored to the role you're going for."
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {TRACKS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className={`group flex flex-col rounded-3xl p-8 transition-all hover:-translate-y-0.5 ${
                t.dark
                  ? "bg-[#0D1E56] text-white hover:shadow-[0_20px_40px_-20px_rgba(13,30,86,0.6)]"
                  : "border border-slate-200 bg-white hover:border-[#0D1E56]/30 hover:shadow-[0_20px_40px_-24px_rgba(13,30,86,0.35)]"
              }`}
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${
                  t.dark ? "bg-white/10" : "bg-[#0D1E56]/[0.07] text-[#0D1E56]"
                }`}
              >
                <t.icon className="h-5 w-5" />
              </span>
              <h2 className={`font-display mt-5 text-2xl font-bold ${t.dark ? "" : "text-[#0D1E56]"}`}>{t.title}</h2>
              <p className={`mt-2 flex-1 leading-relaxed ${t.dark ? "text-white/75" : "text-slate-600"}`}>{t.body}</p>
              <span className={`mt-8 inline-flex items-center gap-2 font-semibold ${t.dark ? "" : "text-[#0D1E56]"}`}>
                {t.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-extrabold text-[#0D1E56]">What you'll get</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {PERKS.map((p) => (
              <div key={p.title} className="rounded-3xl border border-slate-200 bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#9FB8CF]/30 text-[#0D1E56]">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display mt-4 font-bold text-[#0D1E56]">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
