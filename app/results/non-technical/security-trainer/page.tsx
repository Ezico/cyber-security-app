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
import { ArrowLeft, BookOpen, Award, Calendar, Download } from "lucide-react";

export default function SecurityTrainerResult() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
      <PageHeader back={{ href: "/matching", label: "Back to Matching" }} eyebrow="Your results" title="Your Personalized Results" />

      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">

          <Card className="mb-8 overflow-hidden rounded-3xl border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-[#F4F7FA]">
              <div className="flex items-center gap-3">
                <BookOpen className="h-11 w-11 shrink-0 rounded-2xl bg-[#0D1E56] p-2.5 text-white" />
                <div>
                  <CardTitle className="text-2xl text-black">
                    Security Awareness Trainer
                  </CardTitle>
                  <CardDescription className="text-sm font-semibold text-[#5B7A99]">
                    Your Secondary Non-Technical Role Match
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
                    Your assessment reveals strong communication skills and a
                    natural inclination toward helping others learn and grow.
                    Your ability to break down complex concepts and present them
                    in an accessible way makes you well-suited for a Security
                    Awareness Trainer role, where you'll educate employees about
                    security best practices and build a security-conscious
                    culture.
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
                        <span>Excellent communication skills</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Natural teaching ability</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Empathy and patience</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Creative problem-solving</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-[#F4F7FA] p-5">
                    <h4 className="font-semibold text-slate-900 mb-2">
                      Learning Style Match
                    </h4>
                    <p className="text-slate-600 mb-2">
                      As someone who enjoys helping others and sharing
                      knowledge, you'll thrive in security training where you
                      can:
                    </p>
                    <ul className="space-y-1 text-slate-600">
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Develop engaging training materials</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Create interactive learning experiences</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2 font-bold text-emerald-600">✓</span>
                        <span>Build relationships with learners</span>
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
                          Security Awareness Fundamentals
                        </span>
                        <p className="text-sm">
                          Understand common security threats, social engineering
                          tactics, and human factors in security.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">2.</span>
                      <div>
                        <span className="font-medium">
                          Training Program Development
                        </span>
                        <p className="text-sm">
                          Learn to design, develop, and implement comprehensive
                          security awareness programs.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">3.</span>
                      <div>
                        <span className="font-medium">
                          Phishing Simulation and Testing
                        </span>
                        <p className="text-sm">
                          Master tools and techniques for conducting phishing
                          simulations and measuring effectiveness.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">4.</span>
                      <div>
                        <span className="font-medium">
                          Metrics and Reporting
                        </span>
                        <p className="text-sm">
                          Develop skills in measuring training effectiveness and
                          reporting on security awareness metrics.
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
                          Presentation and Public Speaking
                        </span>
                        <p className="text-sm">
                          Develop confidence in presenting to groups of various
                          sizes and technical backgrounds.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">2.</span>
                      <div>
                        <span className="font-medium">
                          Instructional Design
                        </span>
                        <p className="text-sm">
                          Learn adult learning principles and how to create
                          engaging, effective training materials.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">3.</span>
                      <div>
                        <span className="font-medium">Change Management</span>
                        <p className="text-sm">
                          Understand how to drive behavioral change and build a
                          security-conscious culture.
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
                          security concepts for training.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          SANS Security Awareness Professional (SSAP)
                        </span>
                        <p className="text-sm">
                          Specialized certification focused on security
                          awareness program development and management.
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
                          Certified Information Systems Security Professional
                          (CISSP)
                        </span>
                        <p className="text-sm">
                          Comprehensive security certification that enhances
                          credibility in security training roles.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          Certified Professional in Learning and Performance
                          (CPLP)
                        </span>
                        <p className="text-sm">
                          Professional certification for training and
                          development specialists.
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
                          Certified Information Security Manager (CISM)
                        </span>
                        <p className="text-sm">
                          Advanced certification for information security
                          management and program leadership.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">→</span>
                      <div>
                        <span className="font-medium">
                          Master Trainer Certification
                        </span>
                        <p className="text-sm">
                          Advanced training certification for senior training
                          professionals.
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
                Your 30-Day Security Trainer Starter Plan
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
                        Study the fundamentals of security awareness and human
                        factors in cybersecurity
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 3-5:</span>
                      <span>
                        Complete SANS Security Awareness free resources and
                        webinars
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 6-7:</span>
                      <span>
                        Research common social engineering tactics and phishing
                        techniques
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800">
                    Week 2: Training Development
                  </h4>
                  <ul className="mt-2 space-y-2 text-slate-600">
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 8-10:</span>
                      <span>
                        Learn instructional design principles and adult learning
                        theory
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 11-12:</span>
                      <span>
                        Practice creating engaging training materials using free
                        design tools
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 13-14:</span>
                      <span>
                        Study phishing simulation platforms and their
                        implementation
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
                        Develop a sample security awareness training module on a
                        specific topic
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 18-19:</span>
                      <span>
                        Practice presentation skills and record yourself
                        delivering training content
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 20-21:</span>
                      <span>
                        Learn about training metrics and how to measure program
                        effectiveness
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
                        Create a portfolio showcasing your training materials
                        and presentation skills
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 25-27:</span>
                      <span>
                        Update your resume and LinkedIn profile to highlight
                        your training and communication skills
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99] tabular-nums">Day 28-30:</span>
                      <span>
                        Research security awareness trainer positions and
                        prepare for common interview questions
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
                        Begin studying for SANS Security Awareness Professional
                        (SSAP) certification
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99]">→</span>
                      <span>
                        Join security awareness communities and training
                        professional organizations
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2 font-semibold text-[#5B7A99]">→</span>
                      <span>
                        Apply for Security Awareness Trainer, Training
                        Specialist, or Security Education roles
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
                      "Your 30-Day Security Trainer Pivot Plan\n\n" +
                        "Congratulations on completing your cybersecurity career assessment!\n\n" +
                        "This personalized plan will guide you through your first 30 days of transitioning into a Security Awareness Trainer role.\n\n" +
                        "WEEK 1: FOUNDATION BUILDING\n" +
                        "- Day 1-2: Study the fundamentals of security awareness and human factors in cybersecurity\n" +
                        "- Day 3-5: Complete SANS Security Awareness free resources and webinars\n" +
                        "- Day 6-7: Research common social engineering tactics and phishing techniques\n\n" +
                        "WEEK 2: TRAINING DEVELOPMENT\n" +
                        "- Day 8-10: Learn instructional design principles and adult learning theory\n" +
                        "- Day 11-12: Practice creating engaging training materials using free design tools\n" +
                        "- Day 13-14: Study phishing simulation platforms and their implementation\n\n" +
                        "WEEK 3: PRACTICAL APPLICATION\n" +
                        "- Day 15-17: Develop a sample security awareness training module on a specific topic\n" +
                        "- Day 18-19: Practice presentation skills and record yourself delivering training content\n" +
                        "- Day 20-21: Learn about training metrics and how to measure program effectiveness\n\n" +
                        "WEEK 4: CAREER PREPARATION\n" +
                        "- Day 22-24: Create a portfolio showcasing your training materials and presentation skills\n" +
                        "- Day 25-27: Update your resume and LinkedIn profile to highlight your training and communication skills\n" +
                        "- Day 28-30: Research security awareness trainer positions and prepare for common interview questions\n\n" +
                        "NEXT STEPS AFTER 30 DAYS\n" +
                        "- Begin studying for SANS Security Awareness Professional (SSAP) certification\n" +
                        "- Join security awareness communities and training professional organizations\n" +
                        "- Apply for Security Awareness Trainer, Training Specialist, or Security Education roles"
                    )
                );
                element.setAttribute(
                  "download",
                  "30-day-security-trainer-pivot-plan.txt"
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
                Practice security awareness training interview questions with
                AI-powered feedback to ace your training and education
                interviews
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
