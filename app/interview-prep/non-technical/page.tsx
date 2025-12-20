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
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
            Cyber Career Paths Finder
          </h1>
          <p className="text-white text-center mt-2">
            Non-Technical Interview Preparation
          </p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/interview-prep"
            className="inline-flex items-center text-[#0C1E56] hover:text-[#0C1E56]/80 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Interview Prep
          </Link>

          <div className="text-center mb-8">
            <Users className="h-16 w-16 text-[#0C1E56] mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Non-Technical Role Interview Prep
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Practice non-technical cybersecurity interview questions with
              AI-powered feedback
            </p>
          </div>

          <Card className="shadow-lg mb-8">
            <CardHeader className="bg-[#9FB8CF] border-b border-[#9FB8CF]/20">
              <CardTitle className="text-2xl text-[#0C1E56]">
                Choose Your Non-Technical Role
              </CardTitle>
              <CardDescription className="text-black">
                Select the role you're preparing for to get targeted interview
                questions
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">
                    GRC Specialist
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Practice questions about governance, risk management,
                    compliance frameworks, and audit processes
                  </p>
                  <Link href="/interview-prep/non-technical/grc-specialist">
                    <Button className="w-full bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0C1E56]">
                      <Play className="mr-2 h-4 w-4" />
                      Start GRC Specialist Prep
                    </Button>
                  </Link>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">
                    Security Awareness Trainer
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Practice questions about training development, behavior
                    change, and security awareness programs
                  </p>
                  <Link href="/interview-prep/non-technical/security-trainer">
                    <Button className="w-full bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0C1E56]">
                      <Play className="mr-2 h-4 w-4" />
                      Start Trainer Prep
                    </Button>
                  </Link>
                </div>

                {/* <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">Security Program Manager</h3>
                  <p className="text-gray-600 mb-4">
                    Practice questions about program management, strategy development, and stakeholder communication
                  </p>
                  <Link href="/interview-prep/non-technical/program-manager">
                    <Button className="w-full bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0C1E56]">
                      <Play className="mr-2 h-4 w-4" />
                      Start Program Manager Prep
                    </Button>
                  </Link>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">Privacy Officer</h3>
                  <p className="text-gray-600 mb-4">
                    Practice questions about privacy regulations, data protection, and privacy impact assessments
                  </p>
                  <Link href="/interview-prep/non-technical/privacy-officer">
                    <Button className="w-full bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0C1E56]">
                      <Play className="mr-2 h-4 w-4" />
                      Start Privacy Officer Prep
                    </Button>
                  </Link>
                </div> */}
              </div>
            </CardContent>
          </Card>

          <div className="bg-[#9FB8CF]/10 border border-[#9FB8CF]/30 rounded-lg p-6">
            <h3 className="text-lg font-bold text-[#0C1E56] mb-4">
              What to Expect in Non-Technical Interviews
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-800 mb-2">
                  Common Question Types
                </h4>
                <ul className="space-y-1 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#0C1E56] mr-2">•</span>
                    <span>Regulatory and compliance knowledge</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#0C1E56] mr-2">•</span>
                    <span>Risk management scenarios</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#0C1E56] mr-2">•</span>
                    <span>Communication and stakeholder management</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#0C1E56] mr-2">•</span>
                    <span>Policy development and implementation</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">
                  Preparation Tips
                </h4>
                <ul className="space-y-1 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-[#0C1E56] mr-2">•</span>
                    <span>Know relevant regulations and frameworks</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#0C1E56] mr-2">•</span>
                    <span>Prepare examples of process improvements</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#0C1E56] mr-2">•</span>
                    <span>Practice explaining complex concepts simply</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#0C1E56] mr-2">•</span>
                    <span>Demonstrate business acumen</span>
                  </li>
                </ul>
              </div>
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
