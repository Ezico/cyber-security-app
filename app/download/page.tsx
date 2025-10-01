"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, ArrowLeft, Instagram } from "lucide-react"

export default function DownloadPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">Cyber Career Paths Finder</h1>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Link href="/matching" className="inline-flex items-center text-[#0C1E56] hover:text-[#0C1E56]/80 mb-6">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Results
          </Link>

          <Card className="shadow-lg">
            <CardHeader className="text-center bg-[#9FB8CF]/10">
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-[#0C1E56]" />
              </div>
              <CardTitle className="text-2xl text-[#0C1E56]">Congratulations!</CardTitle>
              <CardDescription>
                You've completed your cybersecurity career assessment and discovered your ideal path forward.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-800 mb-4">Your Personalized Career Plan Includes:</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-800 mb-2">Role-Specific Guidance</h4>
                      <ul className="space-y-1 text-gray-600 text-sm">
                        <li className="flex items-start">
                          <span className="text-[#0C1E56] mr-2">✓</span>
                          <span>Detailed role description and responsibilities</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#0C1E56] mr-2">✓</span>
                          <span>Skills assessment and development plan</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#0C1E56] mr-2">✓</span>
                          <span>Certification roadmap</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-800 mb-2">Action Plan</h4>
                      <ul className="space-y-1 text-gray-600 text-sm">
                        <li className="flex items-start">
                          <span className="text-[#0C1E56] mr-2">✓</span>
                          <span>30-day starter plan</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#0C1E56] mr-2">✓</span>
                          <span>Learning resources and recommendations</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#0C1E56] mr-2">✓</span>
                          <span>Career transition strategies</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-[#9FB8CF]/10 p-4 rounded-lg">
                  <h4 className="font-medium text-[#0C1E56] mb-2">Thank You for Using Cyber Career Paths Finder!</h4>
                  <p className="text-gray-600 mb-4">
                    We're excited to be part of your cybersecurity journey. Your personalized plan is designed to help
                    you successfully transition into your ideal cybersecurity role.
                  </p>
                  <p className="text-gray-600">
                    Remember, this is just the beginning. The cybersecurity field is constantly evolving, and continuous
                    learning is key to success. We wish you the best of luck in your new career path!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="bg-[#0C1E56] py-4">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Instagram className="h-4 w-4" />
            <a
              href="https://instagram.com/cybercareerpaths"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#9FB8CF] transition-colors"
            >
              @cybercareerpaths
            </a>
          </div>
          © {new Date().getFullYear()} Cyber Career Paths Finder. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
