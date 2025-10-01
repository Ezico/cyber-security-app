"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Plus, Trash2, Save } from "lucide-react"

interface QuestionOption {
  option_text: string
  option_value: string
  technical_score: number
  non_technical_score: number
  role_scores: Record<string, number>
}

export default function NewQuestion() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    question_text: "",
    question_type: "personality" as "personality" | "skills" | "experience",
    category: "",
    subcategory: "",
    weight: 1.0,
    is_required: true,
  })
  const [options, setOptions] = useState<QuestionOption[]>([
    {
      option_text: "",
      option_value: "",
      technical_score: 0,
      non_technical_score: 0,
      role_scores: {},
    },
  ])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/admin/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          options: options.filter((opt) => opt.option_text.trim() !== ""),
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create question")
      }

      router.push("/admin/questions")
    } catch (error) {
      console.error("Error creating question:", error)
      alert("Failed to create question. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const addOption = () => {
    setOptions([
      ...options,
      {
        option_text: "",
        option_value: "",
        technical_score: 0,
        non_technical_score: 0,
        role_scores: {},
      },
    ])
  }

  const removeOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index))
  }

  const updateOption = (index: number, field: keyof QuestionOption, value: any) => {
    const updatedOptions = [...options]
    updatedOptions[index] = { ...updatedOptions[index], [field]: value }
    setOptions(updatedOptions)
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Link href="/admin/questions">
              <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Questions
              </Button>
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Create New Question</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Question Details */}
          <Card>
            <CardHeader>
              <CardTitle>Question Details</CardTitle>
              <CardDescription>Basic information about the assessment question</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="question_text">Question Text *</Label>
                <Textarea
                  id="question_text"
                  placeholder="Enter the question text..."
                  value={formData.question_text}
                  onChange={(e) => setFormData({ ...formData, question_text: e.target.value })}
                  required
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="question_type">Question Type *</Label>
                  <Select
                    value={formData.question_type}
                    onValueChange={(value: "personality" | "skills" | "experience") =>
                      setFormData({ ...formData, question_type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select question type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="personality">Personality</SelectItem>
                      <SelectItem value="skills">Skills</SelectItem>
                      <SelectItem value="experience">Experience</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    placeholder="e.g., work_style, technical_skills"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="subcategory">Subcategory</Label>
                  <Input
                    id="subcategory"
                    placeholder="Optional subcategory"
                    value={formData.subcategory}
                    onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: Number.parseFloat(e.target.value) || 1.0 })}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_required"
                  checked={formData.is_required}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_required: !!checked })}
                />
                <Label htmlFor="is_required">This question is required</Label>
              </div>
            </CardContent>
          </Card>

          {/* Answer Options */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Answer Options</CardTitle>
                  <CardDescription>Configure the available answer choices and their scoring</CardDescription>
                </div>
                <Button type="button" onClick={addOption} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Option
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {options.map((option, index) => (
                <Card key={index} className="border-2 border-dashed border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-sm font-medium">Option {index + 1}</h4>
                      {options.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeOption(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Option Text *</Label>
                        <Textarea
                          placeholder="Enter the option text..."
                          value={option.option_text}
                          onChange={(e) => updateOption(index, "option_text", e.target.value)}
                          required
                          rows={2}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Option Value</Label>
                        <Input
                          placeholder="e.g., technical_systematic"
                          value={option.option_value}
                          onChange={(e) => updateOption(index, "option_value", e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Technical Score</Label>
                          <Input
                            type="number"
                            min="0"
                            max="5"
                            value={option.technical_score}
                            onChange={(e) =>
                              updateOption(index, "technical_score", Number.parseInt(e.target.value) || 0)
                            }
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Non-Technical Score</Label>
                          <Input
                            type="number"
                            min="0"
                            max="5"
                            value={option.non_technical_score}
                            onChange={(e) =>
                              updateOption(index, "non_technical_score", Number.parseInt(e.target.value) || 0)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Link href="/admin/questions">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? "Creating..." : "Create Question"}
            </Button>
          </div>
        </form>
      </main>

      <footer className="bg-[#0C1E56] py-4 mt-8">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder - Create Question
        </div>
      </footer>
    </div>
  )
}
