"use client"
import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, ArrowLeft, Instagram } from "lucide-react"

export default function DownloadPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
      <PageHeader back={{ href: "/matching", label: "Back to Results" }} eyebrow="Assessment complete" title="Your career plan is ready" />

      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="max-w-3xl mx-auto">

          <Card className="overflow-hidden rounded-3xl border-slate-200 bg-white shadow-sm">
            <CardHeader className="text-center border-b border-slate-100 py-10">
              <div className="flex justify-center mb-4">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50"><CheckCircle className="h-8 w-8 text-emerald-600" /></span>
              </div>
              <CardTitle className="font-display text-2xl font-bold text-[#0D1E56]">Congratulations!</CardTitle>
              <CardDescription>
                You've completed your cybersecurity career assessment and discovered your ideal path forward.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-4">Your Personalized Career Plan Includes:</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="rounded-2xl bg-[#F4F7FA] p-5 text-left">
                      <h4 className="font-semibold text-slate-900 mb-2">Role-Specific Guidance</h4>
                      <ul className="space-y-1 text-slate-600 text-sm">
                        <li className="flex items-start">
                          <span className="mr-2 font-bold text-emerald-600">✓</span>
                          <span>Detailed role description and responsibilities</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 font-bold text-emerald-600">✓</span>
                          <span>Skills assessment and development plan</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 font-bold text-emerald-600">✓</span>
                          <span>Certification roadmap</span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#F4F7FA] p-5 text-left">
                      <h4 className="font-semibold text-slate-900 mb-2">Action Plan</h4>
                      <ul className="space-y-1 text-slate-600 text-sm">
                        <li className="flex items-start">
                          <span className="mr-2 font-bold text-emerald-600">✓</span>
                          <span>30-day starter plan</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 font-bold text-emerald-600">✓</span>
                          <span>Learning resources and recommendations</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2 font-bold text-emerald-600">✓</span>
                          <span>Career transition strategies</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-5">
                  <h4 className="font-display text-lg font-bold text-[#0D1E56] mb-2">Thank you for using Cyber Career Paths!</h4>
                  <p className="text-slate-600 mb-4">
                    We're excited to be part of your cybersecurity journey. Your personalized plan is designed to help
                    you successfully transition into your ideal cybersecurity role.
                  </p>
                  <p className="text-slate-600">
                    Remember, this is just the beginning. The cybersecurity field is constantly evolving, and continuous
                    learning is key to success. We wish you the best of luck in your new career path!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
