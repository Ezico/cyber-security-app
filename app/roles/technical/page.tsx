import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Link from "next/link";
import {
  Shield,
  Terminal,
  Wifi,
  Database,
  Code,
  Search,
} from "lucide-react";

export default function TechnicalRoles() {
  const roles = [
    {
      title: "Security Operations Center (SOC) Analyst",
      icon: <Shield className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Monitor security alerts and respond to security incidents in real-time.",
      jobTitles: [
        "SOC Analyst",
        "Security Analyst",
        "Incident Responder",
        "Threat Hunter",
      ],
      keySkills: [
        "Security monitoring",
        "Incident response",
        "Log analysis",
        "SIEM tools",
      ],
    },
    {
      title: "Penetration Tester",
      icon: <Terminal className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Simulate cyber attacks to identify vulnerabilities before malicious hackers do.",
      jobTitles: [
        "Penetration Tester",
        "Ethical Hacker",
        "Red Team Member",
        "Security Consultant",
      ],
      keySkills: [
        "Ethical hacking",
        "Vulnerability assessment",
        "Exploitation techniques",
        "Report writing",
      ],
    },
    {
      title: "Network Security Engineer",
      icon: <Wifi className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Design and implement secure network architectures and security controls.",
      jobTitles: [
        "Network Security Engineer",
        "Security Engineer",
        "Network Defender",
        "Firewall Administrator",
      ],
      keySkills: [
        "Network protocols",
        "Firewall configuration",
        "VPN setup",
        "Security architecture",
      ],
    },
    {
      title: "Security Engineer",
      icon: <Shield className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Build and maintain security systems to protect digital assets and infrastructure.",
      jobTitles: [
        "Security Engineer",
        "Information Security Engineer",
        "Security Architect",
        "Cloud Security Engineer",
      ],
      keySkills: [
        "Security tools",
        "System hardening",
        "Cloud security",
        "Automation",
      ],
    },
    {
      title: "Application Security Specialist",
      icon: <Code className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Ensure software applications are secure by design and implementation.",
      jobTitles: [
        "AppSec Engineer",
        "Secure Code Reviewer",
        "DevSecOps Engineer",
        "Security Developer",
      ],
      keySkills: [
        "Secure coding",
        "Code review",
        "SAST/DAST tools",
        "DevSecOps practices",
      ],
    },
    {
      title: "Digital Forensics Analyst",
      icon: <Search className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Investigate security breaches and recover evidence for legal proceedings.",
      jobTitles: [
        "Forensic Analyst",
        "Cyber Investigator",
        "eDiscovery Specialist",
        "Incident Investigator",
      ],
      keySkills: [
        "Digital evidence collection",
        "Chain of custody",
        "Forensic tools",
        "Malware analysis",
      ],
    },
    {
      title: "Cloud Security Specialist",
      icon: <Database className="h-6 w-6 text-[#0D1E56]" />,
      description:
        "Secure cloud environments and ensure proper configuration of cloud services.",
      jobTitles: [
        "Cloud Security Engineer",
        "AWS/Azure Security Specialist",
        "Cloud Compliance Analyst",
      ],
      keySkills: [
        "Cloud platforms (AWS/Azure/GCP)",
        "IaC security",
        "Container security",
        "Cloud compliance",
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FB] text-slate-900">
      <PageHeader
        back={{ href: "/categories", label: "All career paths" }}
        eyebrow="Career paths"
        title="Technical roles"
        subtitle="Hands-on work with systems, networks and applications. These roles need technical skills and involve working directly with security tools."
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
          <p className="font-display text-2xl font-bold text-white">Which technical role fits you?</p>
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
