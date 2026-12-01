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
  Terminal,
  Award,
  BookOpen,
  Calendar,
  Download,
} from "lucide-react";

export default function PenetrationTesterResult() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
      <PageHeader back={{ href: "/matching", label: "Back to Matching" }} eyebrow="Your results" title="Your Personalized Results" />

      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">

          <Card className="mb-8 overflow-hidden rounded-3xl border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-[#F4F7FA]">
              <div className="flex items-center gap-3">
                <Terminal className="h-11 w-11 shrink-0 rounded-2xl bg-[#0D1E56] p-2.5 text-white" />
                <div>
                  <CardTitle className="text-2xl text-black">
                    Penetration Tester
                  </CardTitle>
                  <CardDescription className="text-sm font-semibold text-[#5B7A99]">
                    Your Secondary Technical Role Match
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
                    Your assessment shows strong analytical thinking and a
                    methodical approach to problem-solving. Your curiosity about
                    how systems work and preference for hands-on learning makes
                    you well-suited for penetration testing, where you'll
                    ethically hack systems to find vulnerabilities before
                    malicious actors do.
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
                        <span>Methodical problem-solving approach</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Strong analytical mindset</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Curiosity about system vulnerabilities</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Attention to detail</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#F4F7FA] p-5">
                    <h4 className="font-semibold text-slate-900 mb-2">
                      Learning Style Match
                    </h4>
                    <p className="text-slate-600 mb-2">
                      As someone who learns best through hands-on practice,
                      you'll excel in penetration testing where you can:
                    </p>
                    <ul className="space-y-1 text-slate-600">
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Practice on real systems and environments</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Learn through trial and experimentation</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Build skills through practical challenges</span>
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
                          Network Security and Protocols
                        </span>
                        <p className="text-sm">
                          Understand TCP/IP, HTTP/HTTPS, DNS, and other network
                          protocols to identify attack vectors.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">2.</span>
                      <div>
                        <span className="font-medium">
                          Web Application Security
                        </span>
                        <p className="text-sm">
                          Learn to identify and exploit vulnerabilities like SQL
                          injection, XSS, and CSRF.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">3.</span>
                      <div>
                        <span className="font-medium">
                          Operating System Security
                        </span>
                        <p className="text-sm">
                          Master Windows and Linux security, privilege
                          escalation, and system exploitation.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">4.</span>
                      <div>
                        <span className="font-medium">
                          Scripting and Programming
                        </span>
                        <p className="text-sm">
                          Develop skills in Python, Bash, PowerShell for
                          automation and custom exploit development.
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
                        <span className="font-medium">Report Writing</span>
                        <p className="text-sm">
                          Learn to document findings clearly and provide
                          actionable remediation recommendations.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">2.</span>
                      <div>
                        <span className="font-medium">Ethical Mindset</span>
                        <p className="text-sm">
                          Develop strong ethical principles and understand legal
                          boundaries of penetration testing.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">3.</span>
                      <div>
                        <span className="font-medium">
                          Client Communication
                        </span>
                        <p className="text-sm">
                          Practice explaining technical vulnerabilities to
                          non-technical stakeholders.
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
                        <span className="font-medium">CompTIA PenTest+</span>
                        <p className="text-sm">
                          Entry-level penetration testing certification covering
                          planning, scoping, and reporting.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">eLearnSecurity eJPT</span>
                        <p className="text-sm">
                          Practical junior penetration tester certification with
                          hands-on lab exercises.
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
                          Certified Ethical Hacker (CEH)
                        </span>
                        <p className="text-sm">
                          Widely recognized certification covering ethical
                          hacking methodologies and tools.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          GIAC Penetration Tester (GPEN)
                        </span>
                        <p className="text-sm">
                          Hands-on penetration testing skills and techniques
                          certification.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-5">
                  <h4 className="font-semibold text-slate-900">Advanced</h4>
                  <ul className="mt-2 space-y-3 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          Offensive Security Certified Professional (OSCP)
                        </span>
                        <p className="text-sm">
                          Highly respected hands-on penetration testing
                          certification requiring practical skills.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          GIAC Expert-Level Web Application Penetration Tester
                          (GWAPT)
                        </span>
                        <p className="text-sm">
                          Advanced web application security testing and
                          exploitation skills.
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
                Your 30-Day Penetration Tester Starter Plan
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
                        Set up Kali Linux virtual machine and familiarize
                        yourself with basic tools
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 3-5:</span>
                      <span>
                        Complete TryHackMe's "Complete Beginner" path to learn
                        fundamental concepts
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 6-7:</span>
                      <span>
                        Study network fundamentals and TCP/IP protocols through
                        free online resources
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">
                    Week 2: Tool Mastery
                  </h4>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 8-10:</span>
                      <span>
                        Learn Nmap for network scanning and enumeration through
                        practical exercises
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 11-12:</span>
                      <span>
                        Practice with Burp Suite for web application testing on
                        DVWA or WebGoat
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 13-14:</span>
                      <span>
                        Complete basic Metasploit tutorials and practice on
                        vulnerable VMs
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
                        Complete HackTheBox Academy modules on penetration
                        testing methodology
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 18-19:</span>
                      <span>
                        Practice on VulnHub VMs to apply learned techniques in
                        realistic scenarios
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 20-21:</span>
                      <span>
                        Learn basic Python scripting for penetration testing
                        automation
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
                        Create a portfolio showcasing your penetration testing
                        projects and write-ups
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 25-27:</span>
                      <span>
                        Update your resume and LinkedIn profile to highlight
                        your new penetration testing skills
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 28-30:</span>
                      <span>
                        Research entry-level penetration testing positions and
                        prepare for technical interviews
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
                        Begin studying for CompTIA PenTest+ or eJPT
                        certification
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99]">→</span>
                      <span>
                        Join penetration testing communities and participate in
                        CTF competitions
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99]">→</span>
                      <span>
                        Apply for junior penetration tester or security
                        consultant positions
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
                      "Your 30-Day Penetration Tester Pivot Plan\n\n" +
                        "Congratulations on completing your cybersecurity career assessment!\n\n" +
                        "This personalized plan will guide you through your first 30 days of transitioning into a Penetration Tester role.\n\n" +
                        "WEEK 1: FOUNDATION BUILDING\n" +
                        "- Day 1-2: Set up Kali Linux virtual machine and familiarize yourself with basic tools\n" +
                        '- Day 3-5: Complete TryHackMe\'s "Complete Beginner" path to learn fundamental concepts\n' +
                        "- Day 6-7: Study network fundamentals and TCP/IP protocols through free online resources\n\n" +
                        "WEEK 2: TOOL MASTERY\n" +
                        "- Day 8-10: Learn Nmap for network scanning and enumeration through practical exercises\n" +
                        "- Day 11-12: Practice with Burp Suite for web application testing on DVWA or WebGoat\n" +
                        "- Day 13-14: Complete basic Metasploit tutorials and practice on vulnerable VMs\n\n" +
                        "WEEK 3: PRACTICAL APPLICATION\n" +
                        "- Day 15-17: Complete HackTheBox Academy modules on penetration testing methodology\n" +
                        "- Day 18-19: Practice on VulnHub VMs to apply learned techniques in realistic scenarios\n" +
                        "- Day 20-21: Learn basic Python scripting for penetration testing automation\n\n" +
                        "WEEK 4: CAREER PREPARATION\n" +
                        "- Day 22-24: Create a portfolio showcasing your penetration testing projects and write-ups\n" +
                        "- Day 25-27: Update your resume and LinkedIn profile to highlight your new penetration testing skills\n" +
                        "- Day 28-30: Research entry-level penetration testing positions and prepare for technical interviews\n\n" +
                        "NEXT STEPS AFTER 30 DAYS\n" +
                        "- Begin studying for CompTIA PenTest+ or eJPT certification\n" +
                        "- Join penetration testing communities and participate in CTF competitions\n" +
                        "- Apply for junior penetration tester or security consultant positions"
                    )
                );
                element.setAttribute(
                  "download",
                  "30-day-penetration-tester-pivot-plan.txt"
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
                Practice penetration testing interview questions with AI-powered
                feedback to ace your ethical hacking interviews
              </p>
              <Link href="/interview-prep/technical/penetration-tester">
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
