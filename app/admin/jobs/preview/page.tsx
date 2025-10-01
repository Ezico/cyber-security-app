"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Clock,
  DollarSign,
  Building,
  Mail,
  ExternalLink,
} from "lucide-react";

interface JobData {
  title: string;
  company: string;
  location: string;
  type: string;
  category: string;
  salaryMin: string;
  salaryMax: string;
  description: string;
  requirements: string;
  benefits: string;
  applicationUrl: string;
  contactEmail: string;
  isRemote: boolean;
  isUrgent: boolean;
  status: string;
}

export default function JobPreviewPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [jobData, setJobData] = useState<JobData | null>(null);

  useEffect(() => {
    const dataParam = params.get("data");
    if (dataParam) {
      try {
        const decoded = decodeURIComponent(dataParam);
        const parsed = JSON.parse(decoded);
        setJobData(parsed);
      } catch (error) {
        console.error("Error parsing job data:", error);
      }
    }
  }, [params]);

  const title = params.get("title") ?? "Untitled Job";
  const company = params.get("company") ?? "Unknown Company";

  const formatSalary = () => {
    if (jobData?.salaryMin && jobData?.salaryMax) {
      return `$${Number.parseInt(
        jobData.salaryMin
      ).toLocaleString()} - $${Number.parseInt(
        jobData.salaryMax
      ).toLocaleString()}`;
    }
    return null;
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Job Preview
            </h1>
            <Button
              onClick={() => router.back()}
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Back
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="bg-white border-b">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-2xl lg:text-3xl">
                      {jobData?.title || title}
                    </CardTitle>
                    {jobData?.isUrgent && (
                      <Badge variant="destructive" className="text-xs">
                        Urgent
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Building className="h-4 w-4" />
                      <span className="font-medium">
                        {jobData?.company || company}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{jobData?.location}</span>
                      {jobData?.isRemote && (
                        <Badge variant="secondary" className="ml-1 text-xs">
                          Remote
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span className="capitalize">
                        {jobData?.type?.replace("-", " ")}
                      </span>
                    </div>
                    {formatSalary() && (
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        <span>{formatSalary()}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Badge
                      variant={
                        jobData?.category === "technical"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {jobData?.category === "technical"
                        ? "Technical Role"
                        : "Non-Technical Role"}
                    </Badge>
                    <Badge
                      variant={
                        jobData?.status === "active" ? "default" : "secondary"
                      }
                    >
                      {jobData?.status?.charAt(0).toUpperCase() +
                        jobData?.status?.slice(1)}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-col gap-2 lg:min-w-48">
                  {jobData?.applicationUrl && (
                    <Button
                      asChild
                      className="bg-[#0C1E56] hover:bg-[#0C1E56]/90"
                    >
                      <a
                        href={jobData.applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Apply Now
                      </a>
                    </Button>
                  )}
                  {jobData?.contactEmail && (
                    <Button variant="outline" asChild>
                      <a href={`mailto:${jobData.contactEmail}`}>
                        <Mail className="h-4 w-4 mr-2" />
                        Contact HR
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-8">
              {/* Job Description */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Job Description</h3>
                <div className="prose max-w-none">
                  <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                    {jobData?.description}
                  </p>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Requirements</h3>
                <div className="prose max-w-none">
                  <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                    {jobData?.requirements}
                  </div>
                </div>
              </div>

              {/* Benefits */}
              {jobData?.benefits && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">
                    Benefits & Perks
                  </h3>
                  <div className="prose max-w-none">
                    <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                      {jobData.benefits}
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Information */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">How to Apply</h3>
                <div className="space-y-3">
                  {jobData?.applicationUrl && (
                    <div>
                      <p className="text-gray-700 mb-2">Apply online:</p>
                      <a
                        href={jobData.applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0C1E56] hover:underline break-all"
                      >
                        {jobData.applicationUrl}
                      </a>
                    </div>
                  )}
                  {jobData?.contactEmail && (
                    <div>
                      <p className="text-gray-700 mb-2">
                        Or contact us directly:
                      </p>
                      <a
                        href={`mailto:${jobData.contactEmail}`}
                        className="text-[#0C1E56] hover:underline"
                      >
                        {jobData.contactEmail}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="bg-[#0C1E56] py-4">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder - Job Preview
        </div>
      </footer>
    </div>
  );
}
