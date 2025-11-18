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
import {
  ArrowLeft,
  Shield,
  Award,
  BookOpen,
  Calendar,
  Download,
} from "lucide-react";

export default function SOCAnalystResult() {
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
                <Shield className="h-8 w-8 text-[#0C1E56]" />
                <div>
                  <CardTitle className="text-2xl">
                    Security Operations Center (SOC) Analyst
                  </CardTitle>
                  <CardDescription className="text-black">
                    Your Primary Technical Role Match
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
                    Based on your assessment, you show a strong aptitude for
                    hands-on technical work and analytical problem-solving. Your
                    preference for practical application and attention to detail
                    makes you well-suited for a SOC Analyst role, where you'll
                    monitor security alerts and respond to incidents in
                    real-time.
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
                        <span>Analytical mindset</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Technical aptitude</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Detail-oriented approach</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Problem-solving skills</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-[#9FB8CF]/10 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-800 mb-2">
                      Learner Type Match
                    </h4>
                    <p className="text-gray-600 mb-2">
                      As a hands-on learner who prefers practical application,
                      you'll thrive in this role where you can:
                    </p>
                    <ul className="space-y-1 text-gray-600">
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Learn by doing in a live environment</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>
                          Apply technical skills to real-world scenarios
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#0C1E56] mr-2">✓</span>
                        <span>Develop expertise through hands-on practice</span>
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
                          Security Information and Event Management (SIEM)
                        </span>
                        <p className="text-sm">
                          Learn to use tools like Splunk, ELK Stack, or QRadar
                          to monitor and analyze security events.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">2.</span>
                      <div>
                        <span className="font-medium">Log Analysis</span>
                        <p className="text-sm">
                          Develop skills to review and interpret system,
                          network, and application logs.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">3.</span>
                      <div>
                        <span className="font-medium">
                          Network Security Monitoring
                        </span>
                        <p className="text-sm">
                          Understand network protocols and traffic analysis to
                          identify suspicious activities.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">4.</span>
                      <div>
                        <span className="font-medium">Incident Response</span>
                        <p className="text-sm">
                          Learn the process of identifying, containing, and
                          remediating security incidents.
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
                        <span className="font-medium">Critical Thinking</span>
                        <p className="text-sm">
                          Develop the ability to analyze situations quickly and
                          make sound decisions.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">2.</span>
                      <div>
                        <span className="font-medium">Communication</span>
                        <p className="text-sm">
                          Practice clearly documenting incidents and
                          communicating with team members.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">3.</span>
                      <div>
                        <span className="font-medium">Attention to Detail</span>
                        <p className="text-sm">
                          Cultivate the ability to notice subtle patterns and
                          anomalies in data.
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
                          security concepts.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">→</span>
                      <div>
                        <span className="font-medium">
                          GIAC Security Essentials (GSEC)
                        </span>
                        <p className="text-sm">
                          Demonstrates understanding of information security
                          beyond simple terminology.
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
                          Certified SOC Analyst (CSA)
                        </span>
                        <p className="text-sm">
                          Specifically designed for SOC analysts to develop
                          monitoring and detection skills.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">→</span>
                      <div>
                        <span className="font-medium">
                          GIAC Certified Incident Handler (GCIH)
                        </span>
                        <p className="text-sm">
                          Focuses on detecting and responding to security
                          incidents.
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
                          Certified Information Systems Security Professional
                          (CISSP)
                        </span>
                        <p className="text-sm">
                          Comprehensive security certification (requires 5 years
                          of experience).
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">→</span>
                      <div>
                        <span className="font-medium">
                          GIAC Certified Detection Analyst (GCDA)
                        </span>
                        <p className="text-sm">
                          Advanced skills in threat detection and security
                          monitoring.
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
                Your 30-Day SOC Analyst Starter Plan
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
                        Set up a home lab with Security Onion (free SIEM and
                        monitoring solution)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 3-5:</span>
                      <span>
                        Complete CompTIA Security+ study guide chapters 1-3
                        (security concepts)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 6-7:</span>
                      <span>
                        Watch "Introduction to SIEM" free courses on YouTube and
                        practice with your lab
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-700">
                    Week 2: Technical Skills Development
                  </h4>
                  <ul className="mt-2 space-y-2 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 8-10:</span>
                      <span>
                        Learn basic log analysis through free resources like
                        SANS reading room articles
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 11-12:</span>
                      <span>
                        Practice with sample log files and identify common
                        security events
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 13-14:</span>
                      <span>
                        Complete CompTIA Security+ study guide chapters 4-6
                        (network security)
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
                        Join TryHackMe and complete their SOC Level 1 path
                        exercises
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 18-19:</span>
                      <span>
                        Practice incident response scenarios using free online
                        resources
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 20-21:</span>
                      <span>
                        Complete CompTIA Security+ study guide chapters 7-9
                        (threats and vulnerabilities)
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
                        Update your resume highlighting transferable skills and
                        your new security knowledge
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 25-27:</span>
                      <span>
                        Create a LinkedIn profile focused on cybersecurity and
                        connect with SOC professionals
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#0C1E56] mr-2">Day 28-30:</span>
                      <span>
                        Research entry-level SOC positions and prepare for
                        common interview questions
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
                        Schedule your CompTIA Security+ exam for 30-60 days out
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-black mr-2">→</span>
                      <span>
                        Join cybersecurity communities like Reddit's
                        r/cybersecurity and Discord groups
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-black mr-2">→</span>
                      <span>
                        Apply for SOC Analyst Tier 1 positions or related
                        entry-level security roles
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
                // Create a downloadable file with SOC Analyst-specific content
                const element = document.createElement("a");
                element.setAttribute(
                  "href",
                  "data:text/plain;charset=utf-8," +
                    encodeURIComponent(
                      "Your 30-Day SOC Analyst Pivot Plan\n\n" +
                        "Congratulations on completing your cybersecurity career assessment!\n\n" +
                        "This personalized plan will guide you through your first 30 days of transitioning into a SOC Analyst role.\n\n" +
                        "WEEK 1: FOUNDATION BUILDING\n" +
                        "- Day 1-2: Set up a home lab with Security Onion (free SIEM and monitoring solution)\n" +
                        "- Day 3-5: Complete CompTIA Security+ study guide chapters 1-3 (security concepts)\n" +
                        '- Day 6-7: Watch "Introduction to SIEM" free courses on YouTube and practice with your lab\n\n' +
                        "WEEK 2: TECHNICAL SKILLS DEVELOPMENT\n" +
                        "- Day 8-10: Learn basic log analysis through free resources like SANS reading room articles\n" +
                        "- Day 11-12: Practice with sample log files and identify common security events\n" +
                        "- Day 13-14: Complete CompTIA Security+ study guide chapters 4-6 (network security)\n\n" +
                        "WEEK 3: PRACTICAL APPLICATION\n" +
                        "- Day 15-17: Join TryHackMe and complete their SOC Level 1 path exercises\n" +
                        "- Day 18-19: Practice incident response scenarios using free online resources\n" +
                        "- Day 20-21: Complete CompTIA Security+ study guide chapters 7-9 (threats and vulnerabilities)\n\n" +
                        "WEEK 4: CAREER PREPARATION\n" +
                        "- Day 22-24: Update your resume highlighting transferable skills and your new security knowledge\n" +
                        "- Day 25-27: Create a LinkedIn profile focused on cybersecurity and connect with SOC professionals\n" +
                        "- Day 28-30: Research entry-level SOC positions and prepare for common interview questions\n\n" +
                        "NEXT STEPS AFTER 30 DAYS\n" +
                        "- Schedule your CompTIA Security+ exam for 30-60 days out\n" +
                        "- Join cybersecurity communities like Reddit's r/cybersecurity and Discord groups\n" +
                        "- Apply for SOC Analyst Tier 1 positions or related entry-level security roles"
                    )
                );
                element.setAttribute(
                  "download",
                  "30-day-soc-analyst-pivot-plan.txt"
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
                Practice technical interview questions with AI-powered feedback
                to ace your SOC Analyst interviews
              </p>
              <Link href="/interview-prep/technical/soc-analyst">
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
