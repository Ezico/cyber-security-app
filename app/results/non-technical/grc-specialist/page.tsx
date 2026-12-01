"use client";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  ClipboardCheck,
  Award,
  BookOpen,
  Calendar,
  Download,
} from "lucide-react";

export default function GRCSpecialistResult() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
      <PageHeader back={{ href: "/matching", label: "Back to Matching" }} eyebrow="Your results" title="Your Personalized Results" />

      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">

          <Card className="mb-8 overflow-hidden rounded-3xl border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-[#F4F7FA]">
              <div className="flex items-center gap-3">
                <ClipboardCheck className="h-11 w-11 shrink-0 rounded-2xl bg-[#0D1E56] p-2.5 text-white" />
                <div>
                  <CardTitle className="text-2xl text-black">
                    Governance, Risk, and Compliance (GRC) Specialist
                  </CardTitle>
                  <CardDescription className="text-sm font-semibold text-[#5B7A99]">
                    Your Primary Non-Technical Role Match
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-2">
                    Why This Role Matches You
                  </h3>
                  <p className="text-slate-600">
                    Based on your assessment, you demonstrate strong
                    organizational skills, attention to detail, and a preference
                    for structured approaches to problem-solving. Your ability
                    to understand complex requirements and translate them into
                    actionable policies makes you well-suited for a GRC role,
                    where you'll ensure the organization follows security
                    policies, regulations, and industry standards.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#F4F7FA] p-5">
                    <h4 className="font-semibold text-slate-900 mb-2">
                      Your Strengths for This Role
                    </h4>
                    <ul className="space-y-1 text-slate-600">
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Strong organizational skills</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Detail-oriented approach</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Policy and process development</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Strategic thinking abilities</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#F4F7FA] p-5">
                    <h4 className="font-semibold text-slate-900 mb-2">
                      Learning Style Match
                    </h4>
                    <p className="text-slate-600 mb-2">
                      As someone who prefers conceptual understanding and
                      structured learning, you'll excel in GRC where you can:
                    </p>
                    <ul className="space-y-1 text-slate-600">
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Master frameworks and methodologies</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>
                          Develop comprehensive policies and procedures
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Build expertise through systematic study</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="skills" className="mb-8">
            <TabsList className="grid h-auto w-full grid-cols-3 rounded-2xl bg-white p-1 ring-1 ring-slate-200">
              <TabsTrigger className="rounded-xl py-2 font-semibold text-slate-500 data-[state=active]:bg-[#0D1E56] data-[state=active]:text-white data-[state=active]:shadow-none" value="skills">Key Skills</TabsTrigger>
              <TabsTrigger className="rounded-xl py-2 font-semibold text-slate-500 data-[state=active]:bg-[#0D1E56] data-[state=active]:text-white data-[state=active]:shadow-none" value="certifications">Certifications</TabsTrigger>
              <TabsTrigger className="rounded-xl py-2 font-semibold text-slate-500 data-[state=active]:bg-[#0D1E56] data-[state=active]:text-white data-[state=active]:shadow-none" value="plan">30-Day Plan</TabsTrigger>
            </TabsList>

            <TabsContent value="skills" className="mt-3 rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-4 flex items-center">
                <BookOpen className="h-5 w-5 mr-2 text-[#0D1E56]" />
                Essential Skills to Develop
              </h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Technical Skills
                  </h4>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">1.</span>
                      <div>
                        <span className="font-medium">
                          Regulatory Frameworks
                        </span>
                        <p className="text-sm">
                          Master frameworks like NIST, ISO 27001, SOX, HIPAA,
                          GDPR, and industry-specific regulations.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">2.</span>
                      <div>
                        <span className="font-medium">
                          Risk Assessment and Management
                        </span>
                        <p className="text-sm">
                          Learn to identify, assess, and mitigate organizational
                          risks using structured methodologies.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">3.</span>
                      <div>
                        <span className="font-medium">Policy Development</span>
                        <p className="text-sm">
                          Develop skills in creating, implementing, and
                          maintaining security policies and procedures.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">4.</span>
                      <div>
                        <span className="font-medium">
                          Audit and Compliance
                        </span>
                        <p className="text-sm">
                          Understand audit processes, evidence collection, and
                          compliance monitoring techniques.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">Soft Skills</h4>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">1.</span>
                      <div>
                        <span className="font-medium">
                          Communication and Presentation
                        </span>
                        <p className="text-sm">
                          Develop skills to explain complex compliance
                          requirements to various stakeholders.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">2.</span>
                      <div>
                        <span className="font-medium">Project Management</span>
                        <p className="text-sm">
                          Learn to manage compliance initiatives and coordinate
                          cross-functional teams.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">3.</span>
                      <div>
                        <span className="font-medium">Business Acumen</span>
                        <p className="text-sm">
                          Understand how security and compliance align with
                          business objectives and operations.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="certifications"
              className="mt-3 rounded-3xl border border-slate-200 bg-white p-6"
            >
              <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-4 flex items-center">
                <Award className="h-5 w-5 mr-2 text-[#0D1E56]" />
                Recommended Certifications
              </h3>

              <div className="space-y-4">
                <div className="rounded-2xl bg-[#F4F7FA] p-5">
                  <h4 className="font-semibold text-slate-900">Entry-Level</h4>
                  <ul className="mt-2 space-y-3 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">CompTIA Security+</span>
                        <p className="text-sm">
                          Foundational security certification covering essential
                          security and compliance concepts.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          ISACA CISA (Associate Level)
                        </span>
                        <p className="text-sm">
                          Information systems auditing and control fundamentals
                          certification.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-5">
                  <h4 className="font-semibold text-slate-900">Intermediate</h4>
                  <ul className="mt-2 space-y-3 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          Certified in Risk and Information Systems Control
                          (CRISC)
                        </span>
                        <p className="text-sm">
                          Focuses on risk identification, assessment,
                          evaluation, and response.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          ISO 27001 Lead Implementer
                        </span>
                        <p className="text-sm">
                          Demonstrates expertise in implementing ISO 27001 ISMS
                          frameworks.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          Certified Information Systems Auditor (CISA)
                        </span>
                        <p className="text-sm">
                          Premier certification for information systems audit,
                          control, and assurance.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-5">
                  <h4 className="font-semibold text-slate-900">Advanced</h4>
                  <ul className="mt-2 space-y-3 text-slate-600">
                    {/* <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          Certified Information Systems Auditor (CISA)
                        </span>
                        <p className="text-sm">
                          Premier certification for information systems audit,
                          control, and assurance.
                        </p>
                      </div>
                    </li> */}
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          Certified Information Security Manager (CISM)
                        </span>
                        <p className="text-sm">
                          Advanced certification for information security
                          management and governance.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="plan" className="mt-3 rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-[#0D1E56]" />
                Your 30-Day GRC Specialist Starter Plan
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Week 1: Foundation Building
                  </h4>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 1-2:</span>
                      <span>
                        Study the fundamentals of information security
                        governance and risk management
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 3-5:</span>
                      <span>
                        Complete CompTIA Security+ study guide chapters on
                        governance and compliance
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 6-7:</span>
                      <span>
                        Research major regulatory frameworks (NIST, ISO 27001,
                        SOX, HIPAA)
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">
                    Week 2: Framework Mastery
                  </h4>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 8-10:</span>
                      <span>
                        Deep dive into NIST Cybersecurity Framework and its
                        implementation
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 11-12:</span>
                      <span>
                        Study ISO 27001 requirements and control objectives
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 13-14:</span>
                      <span>
                        Learn about risk assessment methodologies and tools
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">
                    Week 3: Practical Application
                  </h4>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 15-17:</span>
                      <span>
                        Practice creating security policies and procedures using
                        templates
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 18-19:</span>
                      <span>
                        Complete online courses on audit fundamentals and
                        compliance monitoring
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 20-21:</span>
                      <span>
                        Study industry-specific regulations relevant to your
                        target sector
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">
                    Week 4: Career Preparation
                  </h4>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 22-24:</span>
                      <span>
                        Update your resume highlighting transferable skills and
                        new GRC knowledge
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 25-27:</span>
                      <span>
                        Create a LinkedIn profile focused on GRC and connect
                        with compliance professionals
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 28-30:</span>
                      <span>
                        Research entry-level GRC positions and prepare for
                        common interview questions
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#9FB8CF] p-4 rounded-lg">
                  <h4 className="font-semibold text-slate-900">
                    Next Steps After 30 Days
                  </h4>
                  <ul className="mt-2 space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99]">→</span>
                      <span>
                        Begin studying for CompTIA Security+ or ISACA CISA
                        certification
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99]">→</span>
                      <span>
                        Join GRC communities and professional organizations like
                        ISACA
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99]">→</span>
                      <span>
                        Apply for GRC Analyst, Compliance Specialist, or Risk
                        Analyst positions
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="text-center">
            <Button
              size="lg"
              className="inline-flex h-11 items-center rounded-xl bg-[#0D1E56] px-5 font-semibold text-white hover:bg-[#162B70]"
              onClick={() => {
                const element = document.createElement("a");
                element.setAttribute(
                  "href",
                  "data:text/plain;charset=utf-8," +
                    encodeURIComponent(
                      "Your 30-Day GRC Specialist Pivot Plan\n\n" +
                        "Congratulations on completing your cybersecurity career assessment!\n\n" +
                        "This personalized plan will guide you through your first 30 days of transitioning into a GRC Specialist role.\n\n" +
                        "WEEK 1: FOUNDATION BUILDING\n" +
                        "- Day 1-2: Study the fundamentals of information security governance and risk management\n" +
                        "- Day 3-5: Complete CompTIA Security+ study guide chapters on governance and compliance\n" +
                        "- Day 6-7: Research major regulatory frameworks (NIST, ISO 27001, SOX, HIPAA)\n\n" +
                        "WEEK 2: FRAMEWORK MASTERY\n" +
                        "- Day 8-10: Deep dive into NIST Cybersecurity Framework and its implementation\n" +
                        "- Day 11-12: Study ISO 27001 requirements and control objectives\n" +
                        "- Day 13-14: Learn about risk assessment methodologies and tools\n\n" +
                        "WEEK 3: PRACTICAL APPLICATION\n" +
                        "- Day 15-17: Practice creating security policies and procedures using templates\n" +
                        "- Day 18-19: Complete online courses on audit fundamentals and compliance monitoring\n" +
                        "- Day 20-21: Study industry-specific regulations relevant to your target sector\n\n" +
                        "WEEK 4: CAREER PREPARATION\n" +
                        "- Day 22-24: Update your resume highlighting transferable skills and new GRC knowledge\n" +
                        "- Day 25-27: Create a LinkedIn profile focused on GRC and connect with compliance professionals\n" +
                        "- Day 28-30: Research entry-level GRC positions and prepare for common interview questions\n\n" +
                        "NEXT STEPS AFTER 30 DAYS\n" +
                        "- Begin studying for CompTIA Security+ or ISACA CISA certification\n" +
                        "- Join GRC communities and professional organizations like ISACA\n" +
                        "- Apply for GRC Analyst, Compliance Specialist, or Risk Analyst positions"
                    )
                );
                element.setAttribute(
                  "download",
                  "30-day-grc-specialist-pivot-plan.txt"
                );
                element.style.display = "none";
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
              }}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Your 30-Day Cybersecurity Pivot Plan
            </Button>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-[#9FB8CF]/10 border border-[#9FB8CF]/30 rounded-2xl p-8">
              <h3 className="font-display text-2xl font-extrabold text-[#0D1E56] mb-4">
                Ready for Your Interview?
              </h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                Practice GRC interview questions with AI-powered feedback to ace
                your governance and compliance interviews
              </p>
              <Link href="/interview-prep/non-technical">
                <Button
                  size="lg"
                  className="bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0D1E56] font-bold text-lg px-8 py-4 rounded-xl shadow-xl hover:shadow-sm transition-all duration-300"
                >
                  Start Interview Prep
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
