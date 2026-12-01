import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import {
  ArrowRight,
  Check,
  Phone,
  User,
  Building2,
  ClipboardList,
  Target,
  Rocket,
  ShieldCheck,
} from "lucide-react";

const NAVY = "#0D1E56";
const BOOKING_URL = "https://cybercareerpaths.as.me/";

const STATS = [
  { value: "10,000+", label: "Assessments completed" },
  { value: "95%", label: "Match accuracy" },
  { value: "50+", label: "Companies trust us" },
  { value: "5 min", label: "To complete" },
];

const STEPS = [
  {
    icon: ClipboardList,
    title: "Take the assessment",
    body: "Quick questions about your skills, experience and how you like to work.",
  },
  {
    icon: Target,
    title: "Get matched",
    body: "See the cybersecurity role that fits you best, with a clear match score.",
  },
  {
    icon: Rocket,
    title: "Start your journey",
    body: "Follow a learning path, prep for interviews and get a 30-day action plan.",
  },
];

function CheckList({ items, light }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3">
          <span
            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
              light ? "bg-white/15 text-white" : "bg-[#0D1E56]/10 text-[#0D1E56]"
            }`}
          >
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className={light ? "text-white/85" : "text-slate-600"}>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: NAVY }}>
        <div aria-hidden className="absolute inset-0 bg-grid-navy" />
        <div
          aria-hidden
          className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, #9FB8CF 0%, transparent 65%)" }}
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-[#C9D8E6]">
              <ShieldCheck className="h-3.5 w-3.5" /> Free · 5-minute career assessment
            </span>
            <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Find where you fit in <span className="text-[#9FB8CF]">cybersecurity.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
              Starting out or switching careers, our assessment matches you with the role that suits your skills,
              personality and goals, then shows you how to get there.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/categories"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#9FB8CF] px-6 font-semibold text-[#0D1E56] transition-colors hover:bg-[#B4C8DA]"
              >
                Start free assessment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={BOOKING_URL}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> Talk to an expert
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/30">
              <img
                src="/images/cyber-woman-professional.png"
                alt="Cybersecurity professional at work"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              />
            </div>
            <div className="absolute -bottom-5 left-4 right-4 sm:left-auto sm:right-[-1rem] sm:w-64 rounded-2xl bg-white p-4 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Your best match</p>
              <div className="mt-1 flex items-baseline justify-between">
                <p className="font-display text-lg font-bold text-[#0D1E56]">SOC Analyst</p>
                <p className="text-sm font-bold text-emerald-600">92%</p>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-slate-100">
                <div className="h-1.5 w-[92%] rounded-full bg-[#0D1E56]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-slate-100">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center md:border-l md:border-slate-100 md:first:border-l-0">
              <p className="font-display text-3xl font-extrabold text-[#0D1E56] sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#5B7A99]">Who it's for</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0D1E56] sm:text-4xl">
              Built for people and the teams that hire them
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col rounded-3xl p-8 text-white" style={{ background: NAVY }}>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
                <User className="h-5 w-5" />
              </span>
              <h3 className="font-display mt-5 text-2xl font-bold">For individuals</h3>
              <p className="mt-1 text-white/70">Find the cybersecurity role that fits you.</p>
              <div className="mt-6 flex-1">
                <CheckList
                  light
                  items={[
                    "Role matching based on your background",
                    "Paths for technical and non-technical people",
                    "AI-powered interview preparation",
                    "A custom 30-day action plan",
                  ]}
                />
              </div>
              <Link
                href="/categories"
                className="group mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white font-semibold text-[#0D1E56] transition-colors hover:bg-[#E8EEF4]"
              >
                Start your journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="flex flex-col rounded-3xl border border-slate-200 bg-[#F4F7FA] p-8">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0D1E56]/10 text-[#0D1E56]">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="font-display mt-5 text-2xl font-bold text-[#0D1E56]">For companies</h3>
              <p className="mt-1 text-slate-500">Assess and grow your cybersecurity talent.</p>
              <div className="mt-6 flex-1">
                <CheckList
                  items={[
                    "Your own branded assessment portal",
                    "Skill gap analysis and reporting",
                    "Manage every candidate in one place",
                    "Enterprise-grade security and compliance",
                  ]}
                />
              </div>
              <Link
                href="/auth/sign-in"
                className="group mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0D1E56] font-semibold text-white transition-colors hover:bg-[#162B70]"
              >
                Get started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#F4F7FA] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#5B7A99]">How it works</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0D1E56] sm:text-4xl">
              Three steps to your matched role
            </h2>
          </div>

          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-3xl border border-slate-200 bg-white p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0D1E56] text-white">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-5xl font-extrabold text-slate-100">0{i + 1}</span>
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-[#0D1E56]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12"
            style={{ background: NAVY }}
          >
            <div aria-hidden className="absolute inset-0 bg-grid-navy" />
            <div className="relative">
              <h2 className="font-display mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
                Ready to find your cybersecurity path?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
                Join thousands of people who found the role that fits them.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/categories"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#9FB8CF] px-6 font-semibold text-[#0D1E56] transition-colors hover:bg-[#B4C8DA]"
                >
                  Start free assessment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/auth/sign-in"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 px-6 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  I'm a company
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
