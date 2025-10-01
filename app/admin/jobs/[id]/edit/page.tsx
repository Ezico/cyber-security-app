"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Save, Eye, Trash2 } from "lucide-react"

interface JobFormData {
  id: string
  title: string
  company: string
  location: string
  type: string
  category: string
  salaryMin: string
  salaryMax: string
  description: string
  requirements: string
  benefits: string
  applicationUrl: string
  contactEmail: string
  isRemote: boolean
  isUrgent: boolean
  status: string
  created_at: string
}

export default function EditJobPosting() {
  const router = useRouter()
  const params = useParams()
  const jobId = params.id as string

  const [formData, setFormData] = useState<JobFormData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Partial<JobFormData>>({})

  useEffect(() => {
    loadJobData()
  }, [jobId])

  const loadJobData = async () => {
    setIsLoading(true)
    try {
      // Simulate API call - in real app, fetch from database
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock job data
      const mockJob: JobFormData = {
        id: jobId,
        title: "SOC Analyst I",
        company: "CyberSecure Corp",
        location: "Remote",
        type: "full-time",
        category: "technical",
        salaryMin: "55000",
        salaryMax: "70000",
        description:
          "We are seeking a SOC Analyst to monitor security events and respond to incidents in our 24/7 Security Operations Center.",
        requirements:
          "• Bachelor's degree in Cybersecurity or related field\n• 1-2 years of experience in security monitoring\n• Knowledge of SIEM tools\n• Strong analytical skills",
        benefits: "• Health insurance\n• 401k matching\n• Remote work flexibility\n• Professional development budget",
        applicationUrl: "https://cybersecurecorp.com/careers/soc-analyst",
        contactEmail: "hr@cybersecurecorp.com",
        isRemote: true,
        isUrgent: false,
        status: "active",
        created_at: new Date().toISOString(),
      }

      setFormData(mockJob)
    } catch (error) {
      console.error("Error loading job data:", error)
      alert("Error loading job data. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: keyof JobFormData, value: string | boolean) => {
    if (!formData) return

    setFormData((prev) =>
      prev
        ? {
            ...prev,
            [field]: value,
          }
        : null,
    )

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }))
    }
  }

  const validateForm = (): boolean => {
    if (!formData) return false

    const newErrors: Partial<JobFormData> = {}

    if (!formData.title.trim()) newErrors.title = "Job title is required"
    if (!formData.company.trim()) newErrors.company = "Company name is required"
    if (!formData.location.trim()) newErrors.location = "Location is required"
    if (!formData.description.trim()) newErrors.description = "Job description is required"
    if (!formData.requirements.trim()) newErrors.requirements = "Requirements are required"

    if (formData.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = "Please enter a valid email address"
    }

    if (formData.applicationUrl && !formData.applicationUrl.startsWith("http")) {
      newErrors.applicationUrl = "Please enter a valid URL (starting with http:// or https://)"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (status?: string) => {
    if (!formData || !validateForm()) return

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const updatedJob = {
        ...formData,
        status: status || formData.status,
        updated_at: new Date().toISOString(),
        salary_range:
          formData.salaryMin && formData.salaryMax ? `$${formData.salaryMin} - $${formData.salaryMax}` : undefined,
      }

      console.log("Job posting updated:", updatedJob)

      // Redirect back to admin dashboard
      router.push("/admin?tab=jobs")
    } catch (error) {
      console.error("Error updating job posting:", error)
      alert("Error updating job posting. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!formData) return

    if (!confirm("Are you sure you want to delete this job posting? This action cannot be undone.")) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Job posting deleted:", formData.id)

      // Redirect back to admin dashboard
      router.push("/admin?tab=jobs")
    } catch (error) {
      console.error("Error deleting job posting:", error)
      alert("Error deleting job posting. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePreview = () => {
    if (!formData) return

    // Open preview in new tab/window
    const previewData = encodeURIComponent(JSON.stringify(formData))
    window.open(`/admin/jobs/preview?data=${previewData}`, "_blank")
  }

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <Link href="/admin" className="text-white hover:text-white/80">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold text-white">Edit Job Posting</h1>
            </div>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-lg text-gray-600">Loading job data...</div>
          </div>
        </main>
      </div>
    )
  }

  if (!formData) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <Link href="/admin" className="text-white hover:text-white/80">
                <ArrowLeft className="h-6 w-6" />
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold text-white">Edit Job Posting</h1>
            </div>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Job Not Found</h2>
            <p className="text-gray-600 mb-6">The job posting you're looking for doesn't exist or has been deleted.</p>
            <Link href="/admin">
              <Button>Back to Admin Dashboard</Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-white hover:text-white/80">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Edit Job Posting</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Edit Job Posting</CardTitle>
              <CardDescription>Update the job posting information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Information */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Job Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., SOC Analyst I"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    className={errors.title ? "border-red-500" : ""}
                  />
                  {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company *</Label>
                  <Input
                    id="company"
                    placeholder="e.g., CyberSecure Corp"
                    value={formData.company}
                    onChange={(e) => handleInputChange("company", e.target.value)}
                    className={errors.company ? "border-red-500" : ""}
                  />
                  {errors.company && <p className="text-sm text-red-500">{errors.company}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    placeholder="e.g., New York, NY or Remote"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    className={errors.location ? "border-red-500" : ""}
                  />
                  {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Employment Type</Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="non-technical">Non-Technical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="paused">Paused</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  placeholder="hr@company.com"
                  value={formData.contactEmail}
                  onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                  className={errors.contactEmail ? "border-red-500" : ""}
                />
                {errors.contactEmail && <p className="text-sm text-red-500">{errors.contactEmail}</p>}
              </div>

              {/* Salary Range */}
              <div className="space-y-4">
                <Label>Salary Range (Optional)</Label>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="salaryMin">Minimum Salary</Label>
                    <Input
                      id="salaryMin"
                      placeholder="50000"
                      value={formData.salaryMin}
                      onChange={(e) => handleInputChange("salaryMin", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salaryMax">Maximum Salary</Label>
                    <Input
                      id="salaryMax"
                      placeholder="70000"
                      value={formData.salaryMax}
                      onChange={(e) => handleInputChange("salaryMax", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Job Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Job Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the role, responsibilities, and what the candidate will be doing..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className={`min-h-32 ${errors.description ? "border-red-500" : ""}`}
                />
                {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <Label htmlFor="requirements">Requirements *</Label>
                <Textarea
                  id="requirements"
                  placeholder="List the required skills, experience, certifications, etc..."
                  value={formData.requirements}
                  onChange={(e) => handleInputChange("requirements", e.target.value)}
                  className={`min-h-32 ${errors.requirements ? "border-red-500" : ""}`}
                />
                {errors.requirements && <p className="text-sm text-red-500">{errors.requirements}</p>}
              </div>

              {/* Benefits */}
              <div className="space-y-2">
                <Label htmlFor="benefits">Benefits (Optional)</Label>
                <Textarea
                  id="benefits"
                  placeholder="List company benefits, perks, etc..."
                  value={formData.benefits}
                  onChange={(e) => handleInputChange("benefits", e.target.value)}
                  className="min-h-24"
                />
              </div>

              {/* Application URL */}
              <div className="space-y-2">
                <Label htmlFor="applicationUrl">Application URL (Optional)</Label>
                <Input
                  id="applicationUrl"
                  placeholder="https://company.com/careers/apply"
                  value={formData.applicationUrl}
                  onChange={(e) => handleInputChange("applicationUrl", e.target.value)}
                  className={errors.applicationUrl ? "border-red-500" : ""}
                />
                {errors.applicationUrl && <p className="text-sm text-red-500">{errors.applicationUrl}</p>}
              </div>

              {/* Options */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isRemote"
                    checked={formData.isRemote}
                    onCheckedChange={(checked) => handleInputChange("isRemote", checked as boolean)}
                  />
                  <Label htmlFor="isRemote">Remote work available</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isUrgent"
                    checked={formData.isUrgent}
                    onCheckedChange={(checked) => handleInputChange("isUrgent", checked as boolean)}
                  />
                  <Label htmlFor="isUrgent">Urgent hiring</Label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                <Button
                  onClick={handlePreview}
                  variant="outline"
                  className="flex-1 bg-transparent"
                  disabled={isSubmitting}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>

                <Button
                  onClick={() => handleSubmit()}
                  className="flex-1 bg-[#0C1E56] hover:bg-[#0C1E56]/90"
                  disabled={isSubmitting}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>

                <Button
                  onClick={handleDelete}
                  variant="outline"
                  className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                  disabled={isSubmitting}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Job
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="bg-[#0C1E56] py-4">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder - Admin Dashboard
        </div>
      </footer>
    </div>
  )
}
