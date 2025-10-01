import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Terminal, Users } from "lucide-react"

export default function InterviewPrep() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">Cyber Career Paths Finder</h1>
          <p className="text-white text-center mt-2">Interview Preparation</p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">AI Interview Prep</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Get ready for your cybersecurity interview with AI-powered practice sessions tailored to your target role
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <Terminal className="h-16 w-16 text-[#0C1E56] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Technical Roles</h3>
                  <p className="text-gray-600 mb-6">
                    Practice technical questions for roles like SOC Analyst, Penetration Tester, Security Engineer, and
                    more
                  </p>
                </div>
                <Link href="/interview-prep/technical">
                  <Button
                    size="lg"
                    className="w-full bg-[#0C1E56] hover:bg-[#0C1E56]/90 text-white font-bold text-lg py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    Prep for a Technical Role
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <Users className="h-16 w-16 text-[#0C1E56] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Non-Technical Roles</h3>
                  <p className="text-gray-600 mb-6">
                    Practice questions for roles like GRC Specialist, Security Awareness Trainer, Policy Analyst, and
                    more
                  </p>
                </div>
                <Link href="/interview-prep/non-technical">
                  <Button
                    size="lg"
                    className="w-full bg-[#9FB8CF] hover:bg-[#9FB8CF]/90 text-[#0C1E56] font-bold text-lg py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    Prep for a Non-Technical Role
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-[#9FB8CF]/10 border border-[#9FB8CF]/30 rounded-2xl p-8 max-w-3xl mx-auto">
              <h3 className="text-xl font-bold text-[#0C1E56] mb-4">What You'll Get</h3>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div>
                  <div className="bg-[#0C1E56] text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-3">
                    <span className="font-bold text-sm">1</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-2">AI-Powered Questions</h4>
                  <p className="text-sm text-gray-600">
                    Get realistic interview questions tailored to your specific cybersecurity role
                  </p>
                </div>
                <div>
                  <div className="bg-[#0C1E56] text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-3">
                    <span className="font-bold text-sm">2</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-2">Instant Feedback</h4>
                  <p className="text-sm text-gray-600">
                    Receive immediate feedback on your answers with suggestions for improvement
                  </p>
                </div>
                <div>
                  <div className="bg-[#0C1E56] text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-3">
                    <span className="font-bold text-sm">3</span>
                  </div>
                  <h4 className="font-medium text-gray-800 mb-2">Practice Sessions</h4>
                  <p className="text-sm text-gray-600">
                    Multiple practice rounds to build confidence and improve your performance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#0C1E56] py-4">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
