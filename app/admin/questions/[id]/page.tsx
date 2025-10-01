"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, Trash2, Eye } from "lucide-react"
import { useRouter } from "next/navigation"

interface QuestionOption {
  id: string
  option_text: string
  option_value: string
  technical_score: number
  non_technical_score: number
  role_scores: Record<string, number>
  order_index: number
}

interface Question {
  id: string
  question_text: string
  question_type: "personality" | "skills" | "experience"
  category: string
  subcategory?: string
  weight: number
  is_required: boolean
  is_active: boolean
  order_index: number
  created_at: string
  updated_at: string
  assessment_question_options: QuestionOption[]
}

export default function QuestionDetail({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [question, setQuestion] = useState<Question | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadQuestion()
  }, [params.id])

  const loadQuestion = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/admin/questions/${params.id}`)
      if (!response.ok) throw new Error("Failed to fetch question")
      const data = await response.json()
      setQuestion(data)
    } catch (error) {
      console.error("Error loading question:", error)
    } finally {
      setLoading(false)
    }
  }

  const deleteQuestion = async () => {
    if (!confirm("Are you sure you want to delete this question? This action cannot be undone.")) {
      return
    }

    try {
      const response = await fetch(`/api/admin/questions/${params.id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete question")

      router.push("/admin/questions")
    } catch (error) {
      console.error("Error deleting question:", error)
      alert("Failed to delete question. Please try again.")
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-white text-center">Question Details</h1>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-lg text-gray-600">Loading question...</div>
          </div>
        </main>
      </div>
    )
  }

  if (!question) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-white text-center">Question Not Found</h1>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-lg text-gray-600 mb-4">The requested question could not be found.</p>
            <Link href="/admin/questions">
              <Button>Back to Questions</Button>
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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin/questions">
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Questions
                </Button>
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold text-white">Question Details</h1>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/questions/${question.id}/edit`}>
                <Button className="bg-white text-[#0C1E56] hover:bg-gray-100">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </Link>
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                onClick={deleteQuestion}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Question Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Question Information</CardTitle>
                <div className="flex gap-2">
                  <Badge
                    variant={
                      question.question_type === "personality"
                        ? "default"
                        : question.question_type === "skills"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {question.question_type}
                  </Badge>
                  {question.is_required && <Badge variant="destructive">Required</Badge>}
                  {!question.is_active && <Badge variant="secondary">Inactive</Badge>}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Question Text</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{question.question_text}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <h4 className="font-medium text-sm text-gray-500 mb-1">Category</h4>
                  <p className="text-gray-900">{question.category || "Not specified"}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-gray-500 mb-1">Subcategory</h4>
                  <p className="text-gray-900">{question.subcategory || "Not specified"}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-gray-500 mb-1">Weight</h4>
                  <p className="text-gray-900">{question.weight}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-gray-500 mb-1">Order</h4>
                  <p className="text-gray-900">{question.order_index}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-sm text-gray-500 mb-1">Created</h4>
                  <p className="text-gray-900">{new Date(question.created_at).toLocaleString()}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-gray-500 mb-1">Last Updated</h4>
                  <p className="text-gray-900">{new Date(question.updated_at).toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Answer Options */}
          <Card>
            <CardHeader>
              <CardTitle>Answer Options ({question.assessment_question_options.length})</CardTitle>
              <CardDescription>Available answer choices and their scoring configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {question.assessment_question_options
                  .sort((a, b) => a.order_index - b.order_index)
                  .map((option, index) => (
                    <Card key={option.id} className="border-l-4 border-l-[#0C1E56]">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-medium">Option {index + 1}</h4>
                          <div className="flex gap-2">
                            <Badge variant="outline">Tech: {option.technical_score}</Badge>
                            <Badge variant="outline">Non-Tech: {option.non_technical_score}</Badge>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-2">{option.option_text}</p>

                        {option.option_value && (
                          <div className="text-sm text-gray-500">
                            <span className="font-medium">Value:</span> {option.option_value}
                          </div>
                        )}

                        {Object.keys(option.role_scores).length > 0 && (
                          <div className="mt-3">
                            <h5 className="text-sm font-medium text-gray-700 mb-2">Role-specific Scores:</h5>
                            <div className="flex flex-wrap gap-2">
                              {Object.entries(option.role_scores).map(([role, score]) => (
                                <Badge key={role} variant="secondary">
                                  {role}: {score}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}

                {question.assessment_question_options.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Eye className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>No answer options configured for this question.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="bg-[#0C1E56] py-4 mt-8">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder - Question Details
        </div>
      </footer>
    </div>
  )
}
