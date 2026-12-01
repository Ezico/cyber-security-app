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
import { ArrowLeft, Users, Play } from "lucide-react";

export default function NonTechnicalInterviewPrep() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
      <PageHeader back={{ href: "/interview-prep", label: "Back to Interview Prep" }} eyebrow="Interview prep" title="Non-Technical Interview Preparation" />

      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#0D1E56] mb-3">
              Non-Technical Role Interview Prep
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Practice non-technical cybersecurity interview questions with
              AI-powered feedback
            </p>
          </div>

          <Card className="mb-8 overflow-hidden rounded-3xl border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-[#F4F7FA]">
              <CardTitle className="font-display text-2xl font-bold text-[#0D1E56]">
                Choose Your Non-Technical Role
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
                    GRC Specialist
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Practice questions about governance, risk management,
                    compliance frameworks, and audit processes
                  </p>
                  <Link href="/interview-prep/non-technical/grc-specialist">
                    <Button className="h-11 w-full rounded-xl bg-[#9FB8CF]/40 font-semibold text-[#0D1E56] hover:bg-[#9FB8CF]/60">
                      <Play className="mr-2 h-4 w-4" />
                      Start GRC Specialist Prep
                    </Button>
                  </Link>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-3">
                    Security Awareness Trainer
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Practice questions about training development, behavior
                    change, and security awareness programs
                  </p>
                  <Link href="/interview-prep/non-technical/security-trainer">
                    <Button className="h-11 w-full rounded-xl bg-[#9FB8CF]/40 font-semibold text-[#0D1E56] hover:bg-[#9FB8CF]/60">
                      <Play className="mr-2 h-4 w-4" />
                      Start Trainer Prep
                    </Button>
                  </Link>
                </div>

                {/* <div className="rounded-2xl bg-[#F4F7FA] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-3">Security Program Manager</h3>
                  <p className="text-slate-600 mb-4">
                    Practice questions about program management, strategy development, and stakeholder communication
                  </p>
                  <Link href="/interview-prep/non-technical/program-manager">
                    <Button className="h-11 w-full rounded-xl bg-[#9FB8CF]/40 font-semibold text-[#0D1E56] hover:bg-[#9FB8CF]/60">
                      <Play className="mr-2 h-4 w-4" />
                      Start Program Manager Prep
                    </Button>
                  </Link>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-6">
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-3">Privacy Officer</h3>
                  <p className="text-slate-600 mb-4">
                    Practice questions about privacy regulations, data protection, and privacy impact assessments
                  </p>
                  <Link href="/interview-prep/non-technical/privacy-officer">
                    <Button className="h-11 w-full rounded-xl bg-[#9FB8CF]/40 font-semibold text-[#0D1E56] hover:bg-[#9FB8CF]/60">
                      <Play className="mr-2 h-4 w-4" />
                      Start Privacy Officer Prep
                    </Button>
                  </Link>
                </div> */}
              </div>
            </CardContent>
          </Card>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-4">
              What to Expect in Non-Technical Interviews
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">
                  Common Question Types
                </h4>
                <ul className="space-y-1 text-slate-600">
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Regulatory and compliance knowledge</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Risk management scenarios</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Communication and stakeholder management</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Policy development and implementation</span>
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
                    <span>Know relevant regulations and frameworks</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Prepare examples of process improvements</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Practice explaining complex concepts simply</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                    <span>Demonstrate business acumen</span>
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
