"use client";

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
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
            Cyber Career Paths Finder
          </h1>
          <p className="text-white text-center mt-2">
            Your Personalized Results
          </p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/matching"
            className="inline-flex items-center text-[#0C1E56] hover:text-[#0C1E56]/80 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Matching
          </Link>

          <Card className="shadow-lg mb-8">
            <CardHeader className="bg-[#9FB8CF] border-b border-[#9FB8CF]/20">
              <div className="flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-[#0C1E56]" />
                <div>
                  <CardTitle className="text-2xl text-black">
                    Security Awareness Trainer
                  </CardTitle>
                  <CardDescription className="text-black">
                    Your Secondary Non-Technical Role Match
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">
                    Why This Role Matches You
                  </h3>
                  <p className="text-gray-600">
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
                  <div className="bg-[#9FB8CF]/10 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-800 mb-2">
                      Your Strengths for This Role
                    </h4>
                    <ul className="space-y-1 text-gray-600">
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Excellent communication skills</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Natural teaching ability</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Empathy and patience</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Creative problem-solving</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-[#9FB8CF]/10 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-800 mb-2">
                      Learning Style Match
                    </h4>
                    <p className="text-gray-600 mb-2">
                      As someone who enjoys helping others and sharing
                      knowledge, you'll thrive in security training where you
                      can:
                    </p>
                    <ul className="space-y-1 text-gray-600">
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Develop engaging training materials</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Create interactive learning experiences</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Build relationships with learners</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="skills" className="mb-8">
            <TabsList className="grid grid-cols-3 bg-[#9FB8CF] font-bold text-[#0C1E56]">
              <TabsTrigger value="skills">Key Skills</TabsTrigger>
              <TabsTrigger value="certifications">Certifications</TabsTrigger>
              <TabsTrigger value="plan">30-Day Plan</TabsTrigger>
            </TabsList>

            <TabsContent value="skills" className="p-4 border rounded-md mt-2">
              <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
                <BookOpen className="h-5 w-5 mr-2 text-[#0C1E56]" />
                Essential Skills to Develop
              </h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-700">
                    Technical Skills
                  </h4>
                  <ul className="mt-2 space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">1.</span>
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
                      <span className="text-[#0C1E56] mr-2">2.</span>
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
                      <span className="text-[#0C1E56] mr-2">3.</span>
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
                      <span className="text-[#0C1E56] mr-2">4.</span>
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
                  <h4 className="font-medium text-gray-700">Soft Skills</h4>
                  <ul className="mt-2 space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">1.</span>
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
                      <span className="text-[#0C1E56] mr-2">2.</span>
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
                      <span className="text-[#0C1E56] mr-2">3.</span>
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
              className="p-4 border rounded-md mt-2"
            >
              <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
                <Award className="h-5 w-5 mr-2 text-[#0C1E56]" />
                Recommended Certifications
              </h3>

              <div className="space-y-4">
                <div className="bg-[#9FB8CF]/10 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-800">Entry-Level</h4>
                  <ul className="mt-2 space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">→</span>
                      <div>
                        <span className="font-medium">CompTIA Security+</span>
                        <p className="text-sm">
                          Foundational security certification covering essential
                          security concepts for training.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">→</span>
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

                <div className="bg-[#9FB8CF]/10 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-800">Intermediate</h4>
                  <ul className="mt-2 space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">→</span>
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
                      <span className="text-[#0C1E56] mr-2">→</span>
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

                <div className="bg-[#9FB8CF]/10 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-800">Advanced</h4>
                  <ul className="mt-2 space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">→</span>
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
                      <span className="text-[#0C1E56] mr-2">→</span>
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

            <TabsContent value="plan" className="p-4 border rounded-md mt-2">
              <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-[#0C1E56]" />
                Your 30-Day Security Trainer Starter Plan
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-gray-700">
                    Week 1: Foundation Building
                  </h4>
                  <ul className="mt-2 space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 1-2:</span>
                      <span>
                        Study the fundamentals of security awareness and human
                        factors in cybersecurity
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 3-5:</span>
                      <span>
                        Complete SANS Security Awareness free resources and
                        webinars
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 6-7:</span>
                      <span>
                        Research common social engineering tactics and phishing
                        techniques
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700">
                    Week 2: Training Development
                  </h4>
                  <ul className="mt-2 space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 8-10:</span>
                      <span>
                        Learn instructional design principles and adult learning
                        theory
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 11-12:</span>
                      <span>
                        Practice creating engaging training materials using free
                        design tools
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 13-14:</span>
                      <span>
                        Study phishing simulation platforms and their
                        implementation
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700">
                    Week 3: Practical Application
                  </h4>
                  <ul className="mt-2 space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 15-17:</span>
                      <span>
                        Develop a sample security awareness training module on a
                        specific topic
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 18-19:</span>
                      <span>
                        Practice presentation skills and record yourself
                        delivering training content
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 20-21:</span>
                      <span>
                        Learn about training metrics and how to measure program
                        effectiveness
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700">
                    Week 4: Career Preparation
                  </h4>
                  <ul className="mt-2 space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 22-24:</span>
                      <span>
                        Create a portfolio showcasing your training materials
                        and presentation skills
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 25-27:</span>
                      <span>
                        Update your resume and LinkedIn profile to highlight
                        your training and communication skills
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 28-30:</span>
                      <span>
                        Research security awareness trainer positions and
                        prepare for common interview questions
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#9FB8CF] p-4 rounded-lg">
                  <h4 className="font-medium text-black">
                    Next Steps After 30 Days
                  </h4>
                  <ul className="mt-2 space-y-2 text-black">
                    <li className="flex items-start">
                      <span className="text-black mr-2">→</span>
                      <span>
                        Begin studying for SANS Security Awareness Professional
                        (SSAP) certification
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-black mr-2">→</span>
                      <span>
                        Join security awareness communities and training
                        professional organizations
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-black mr-2">→</span>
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
              className="bg-[#0C1E56] text-white hover:bg-[#0C1E56]/90 inline-flex items-center"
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
              <h3 className="text-2xl font-bold text-[#0C1E56] mb-4">
                Ready for Your Interview?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Practice security awareness training interview questions with
                AI-powered feedback to ace your training and education
                interviews
              </p>
              <Link href="/interview-prep/non-technical">
                <Button
                  size="lg"
                  className="bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0C1E56] font-bold text-lg px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  Start Interview Prep
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#0C1E56] py-4">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}
