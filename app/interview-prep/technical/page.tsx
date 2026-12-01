import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Terminal, Play } from "lucide-react";

export default function TechnicalInterviewPrep() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
      <PageHeader back={{ href: "/interview-prep", label: "Back to Interview Prep" }} eyebrow="Interview prep" title="Technical Interview Preparation" />

      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#0D1E56] mb-3">
              Technical Role Interview Prep
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Practice technical cybersecurity interview questions with
              AI-powered feedback
            </p>
          </div>

          <Card className="mb-8 overflow-hidden rounded-3xl border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-[#F4F7FA]">
              <CardTitle className="font-display text-2xl font-bold text-[#0D1E56]">
                Choose Your Technical Role
              </CardTitle>
              <CardDescription className="text-sm font-semibold text-[#5B7A99]">
                Select the role you're preparing for to get targeted interview
                questions
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-[#F4F7FA] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-3">
                    SOC Analyst
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Practice questions about incident response, SIEM tools, log
                    analysis, and threat detection
                  </p>
                  <Link href="/interview-prep/technical/soc-analyst">
                    <Button className="h-11 w-full rounded-xl bg-[#0D1E56] font-semibold text-white hover:bg-[#162B70]">
                      <Play className="mr-2 h-4 w-4" />
                      Start SOC Analyst Prep
                    </Button>
                  </Link>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-3">
                    Penetration Tester
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Practice questions about vulnerability assessment,
                    exploitation techniques, and ethical hacking
                  </p>
                  <Link href="/interview-prep/technical/penetration-tester">
                    <Button className="h-11 w-full rounded-xl bg-[#0D1E56] font-semibold text-white hover:bg-[#162B70]">
                      <Play className="mr-2 h-4 w-4" />
                      Start Pen Tester Prep
                    </Button>
                  </Link>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-3">
                    Security Engineer
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Practice questions about security architecture, system
                    hardening, and security tools
                  </p>
                  <Link href="/interview-prep/technical/security-engineer">
                    <Button className="h-11 w-full rounded-xl bg-[#0D1E56] font-semibold text-white hover:bg-[#162B70]">
                      <Play className="mr-2 h-4 w-4" />
                      Start Security Engineer Prep
                    </Button>
                  </Link>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-3">
                    Cloud Security Specialist
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Practice questions about cloud platforms, container
                    security, and DevSecOps practices
                  </p>
                  <Link href="/interview-prep/technical/cloud-security">
                    <Button className="h-11 w-full rounded-xl bg-[#0D1E56] font-semibold text-white hover:bg-[#162B70]">
                      <Play className="mr-2 h-4 w-4" />
                      Start Cloud Security Prep
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-4">
              What to Expect in Technical Interviews
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">
                  Common Question Types
                </h4>
                <ul className="space-y-1 text-slate-600">
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Technical knowledge and concepts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Hands-on scenario-based problems</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Tool-specific questions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Incident response scenarios</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">
                  Preparation Tips
                </h4>
                <ul className="space-y-1 text-slate-600">
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Practice explaining technical concepts clearly</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Review common security frameworks</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Prepare real-world examples</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Stay updated on current threats</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
