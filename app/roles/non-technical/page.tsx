import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Link from "next/link";
import {
  ClipboardCheck,
  BookOpen,
  Users,
  LineChart,
  MessageSquare,
  FileText,
} from "lucide-react";

export default function NonTechnicalRoles() {
  const roles = [
    {
      title: "Governance, Risk, and Compliance (GRC) Specialist",
      icon: <ClipboardCheck className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Ensure the organization follows security policies, regulations, and industry standards.",
      jobTitles: [
        "GRC Analyst",
        "Compliance Specialist",
        "Risk Analyst",
        "Security Auditor",
      ],
      keySkills: [
        "Regulatory knowledge",
        "Policy development",
        "Risk assessment",
        "Audit processes",
      ],
    },
    {
      title: "Security Awareness Trainer",
      icon: <BookOpen className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Educate employees about security best practices and build a security-conscious culture.",
      jobTitles: [
        "Security Awareness Manager",
        "Training Specialist",
        "Security Educator",
        "Phishing Simulation Specialist",
      ],
      keySkills: [
        "Training development",
        "Communication",
        "Behavior change",
        "Program management",
      ],
    },
    {
      title: "Cybersecurity Project Manager",
      icon: <LineChart className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Coordinate security initiatives, manage resources, and ensure project success.",
      jobTitles: [
        "Security Project Manager",
        "Program Manager",
        "Security Implementation Lead",
      ],
      keySkills: [
        "Project management",
        "Stakeholder management",
        "Resource planning",
        "Risk management",
      ],
    },
    {
      title: "Security Sales Engineer",
      icon: <MessageSquare className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Explain technical security solutions to potential clients and support the sales process.",
      jobTitles: [
        "Security Solutions Consultant",
        "Pre-Sales Engineer",
        "Security Advisor",
      ],
      keySkills: [
        "Technical communication",
        "Presentation skills",
        "Solution design",
        "Customer relationship",
      ],
    },
    {
      title: "Privacy Officer",
      icon: <FileText className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Ensure the organization handles personal data properly and complies with privacy laws.",
      jobTitles: [
        "Data Protection Officer",
        "Privacy Manager",
        "GDPR Specialist",
        "Privacy Compliance Manager",
      ],
      keySkills: [
        "Privacy regulations",
        "Data mapping",
        "Impact assessments",
        "Privacy by design",
      ],
    },
    {
      title: "Security Program Manager",
      icon: <Users className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Develop and oversee the organization's overall security strategy and programs.",
      jobTitles: [
        "Security Director",
        "CISO",
        "Security Manager",
        "Security Program Lead",
      ],
      keySkills: [
        "Leadership",
        "Strategy development",
        "Budget management",
        "Executive communication",
      ],
    },
    {
      title: "Cybersecurity Policy Analyst",
      icon: <ClipboardCheck className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Develop security policies and procedures that align with business objectives and regulations.",
      jobTitles: [
        "Policy Analyst",
        "Security Documentation Specialist",
        "Governance Analyst",
      ],
      keySkills: [
        "Policy writing",
        "Research",
        "Regulatory analysis",
        "Documentation",
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FB] text-slate-900">
      <PageHeader
        back={{ href: "/categories", label: "All career paths" }}
        eyebrow="Career paths"
        title="Non-technical roles"
        subtitle="Policies, processes and people rather than hands-on technical work. These roles draw on business sense, communication and organisational know-how."
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {roles.map((role, index) => (
            <article
              key={index}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#0D1E56]/30"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#0D1E56]/[0.07] [&_svg]:h-5 [&_svg]:w-5">
                  {role.icon}
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold leading-snug text-[#0D1E56]">{role.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{role.description}</p>
                </div>
              </div>
              <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Common job titles</p>
                  <p className="mt-1.5 text-sm text-slate-700">{role.jobTitles.join(" · ")}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Key skills</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {role.keySkills.map((s) => (
                      <span key={s} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-[#0D1E56] p-8 text-center sm:p-10">
          <p className="font-display text-2xl font-bold text-white">Which non-technical role fits you?</p>
          <p className="mt-2 text-white/70">A short assessment will match you to the role that suits you best.</p>
          <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
            <Link
              href="/assessment"
              className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-[#9FB8CF] px-6 font-semibold text-[#0D1E56] transition-colors hover:bg-[#B4C8DA]"
            >
              Take the assessment
            </Link>
            <a
              href="https://cybercareerpaths.as.me/"
              className="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-white/25 px-6 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Talk to an expert
            </a>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
