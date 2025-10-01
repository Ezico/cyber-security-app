"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Edit, Trash2, Search, ArrowLeft, Eye, Settings, Users, FileText } from "lucide-react"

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

export default function QuestionsManagement() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [activeTab, setActiveTab] = useState("all")

  useEffect(() => {
    loadQuestions()
  }, [])

  const loadQuestions = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/admin/questions")
      if (!response.ok) throw new Error("Failed to fetch questions")
      const data = await response.json()
      setQuestions(data)
    } catch (error) {
      console.error("Error loading questions:", error)
    } finally {
      setLoading(false)
    }
  }

  const deleteQuestion = async (id: string) => {
    if (!confirm("Are you sure you want to delete this question? This action cannot be undone.")) {
      return
    }

    try {
      const response = await fetch(`/api/admin/questions/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) throw new Error("Failed to delete question")

      await loadQuestions()
    } catch (error) {
      console.error("Error deleting question:", error)
      alert("Failed to delete question. Please try again.")
    }
  }

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch =
      !searchTerm ||
      question.question_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.category?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = activeTab === "all" || question.question_type === activeTab

    return matchesSearch && matchesType
  })

  const getQuestionStats = (type?: string) => {
    const filtered = type ? questions.filter((q) => q.question_type === type) : questions
    return {
      total: filtered.length,
      active: filtered.filter((q) => q.is_active).length,
      required: filtered.filter((q) => q.is_required).length,
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-white text-center">Questions Management</h1>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-lg text-gray-600">Loading questions...</div>
          </div>
        </main>
      </div>
    )
  }

  const allStats = getQuestionStats()
  const personalityStats = getQuestionStats("personality")
  const skillsStats = getQuestionStats("skills")
  const experienceStats = getQuestionStats("experience")

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/admin">
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Admin
                </Button>
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold text-white">Questions Management</h1>
            </div>
            <Link href="/admin/questions/new">
              <Button className="bg-white text-[#0C1E56] hover:bg-gray-100">
                <Plus className="h-4 w-4 mr-2" />
                Add Question
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Questions</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allStats.total}</div>
              <p className="text-xs text-muted-foreground">
                {allStats.active} active, {allStats.required} required
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Personality</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{personalityStats.total}</div>
              <p className="text-xs text-muted-foreground">{personalityStats.active} active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skills</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{skillsStats.total}</div>
              <p className="text-xs text-muted-foreground">{skillsStats.active} active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Experience</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{experienceStats.total}</div>
              <p className="text-xs text-muted-foreground">{experienceStats.active} active</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Assessment Questions</CardTitle>
                <CardDescription>Manage questions and options for the career assessment</CardDescription>
              </div>
              <Button onClick={loadQuestions} variant="outline">
                Refresh
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All Questions</TabsTrigger>
                <TabsTrigger value="personality">Personality</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="space-y-6">
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search questions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Questions List */}
                <div className="space-y-4">
                  {filteredQuestions.map((question) => (
                    <Card key={question.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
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
                            <h3 className="text-lg font-semibold mb-2">{question.question_text}</h3>
                            <div className="text-sm text-gray-600 mb-2">
                              Category: {question.category}
                              {question.subcategory && ` • ${question.subcategory}`}
                            </div>
                            <div className="text-sm text-gray-500 mb-3">
                              {question.assessment_question_options.length} options • Weight: {question.weight}
                            </div>
                            <div className="text-xs text-gray-400">
                              Last updated: {new Date(question.updated_at).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex gap-2 ml-4">
                            <Link href={`/admin/questions/${question.id}`}>
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Link href={`/admin/questions/${question.id}/edit`}>
                              <Button size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 hover:text-red-700 bg-transparent"
                              onClick={() => deleteQuestion(question.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredQuestions.length === 0 && (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
                    <p className="text-gray-500 mb-4">
                      {searchTerm
                        ? "No questions match your search criteria."
                        : "Get started by creating your first question."}
                    </p>
                    <Link href="/admin/questions/new">
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Question
                      </Button>
                    </Link>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>

      <footer className="bg-[#0C1E56] py-4 mt-8">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder - Questions Management
        </div>
      </footer>
    </div>
  )
}
