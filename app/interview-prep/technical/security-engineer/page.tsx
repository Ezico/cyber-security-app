"use client";
import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, CheckCircle, AlertCircle, XCircle } from "lucide-react";

const questions = [
  "How do you stay current with the latest cybersecurity threats and security architecture best practices?",
  "Describe a time you helped design or implement security controls for a critical system or network.",
  "What's your approach to secure code review and integrating security into the development lifecycle?",
  "How would you handle a critical zero-day vulnerability affecting multiple production systems?",
  "What security frameworks, tools, and technologies do you have hands-on experience with for building secure systems?",
];

export default function SecurityEngineerInterview() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState<
    "Super" | "Average" | "Needs Practice" | null
  >(null);

  const handleSubmit = () => {
    const ratings: ("Super" | "Average" | "Needs Practice")[] = [
      "Super",
      "Average",
      "Needs Practice",
    ];
    const randomRating = ratings[Math.floor(Math.random() * ratings.length)];
    setRating(randomRating);
    setSubmitted(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswer("");
      setSubmitted(false);
      setRating(null);
    }
  };

  const getRatingIcon = () => {
    switch (rating) {
      case "Super":
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case "Average":
        return <AlertCircle className="h-6 w-6 text-yellow-500" />;
      case "Needs Practice":
        return <XCircle className="h-6 w-6 text-red-500" />;
      default:
        return null;
    }
  };

  const getImprovementTips = () => {
    switch (rating) {
      case "Super":
        return [
          "Excellent understanding of security engineering principles!",
          "Great examples of implementing security controls",
          "Consider discussing security metrics and measurement",
        ];
      case "Average":
        return [
          "Good technical knowledge, but provide more specific examples",
          "Include details about security architecture decisions you've made",
          "Mention specific tools and frameworks you've implemented",
        ];
      case "Needs Practice":
        return [
          "Focus on learning security engineering fundamentals",
          "Study secure design patterns and architecture principles",
          "Practice with security frameworks like NIST or ISO 27001",
        ];
      default:
        return [];
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
      <PageHeader back={{ href: "/interview-prep/technical", label: "Back to Technical Interview Prep" }} title="Security Engineer Interview Prep" subtitle={<>Question {currentQuestion + 1} of {questions.length}</>} />

      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="max-w-4xl mx-auto">

          <Card className="mb-8 overflow-hidden rounded-3xl border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-[#F4F7FA]">
              <CardTitle className="font-display text-2xl font-bold text-[#0D1E56]">
                Interview Question
              </CardTitle>
              <CardDescription className="text-sm font-semibold text-[#5B7A99]">
                Take your time to provide a thoughtful, detailed answer
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="mb-6">
                <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-4">
                  {questions[currentQuestion]}
                </h3>

                <Textarea
                  placeholder="Type your answer here..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="min-h-[200px] mb-4"
                  disabled={submitted}
                />

                {!submitted ? (
                  <Button
                    onClick={handleSubmit}
                    disabled={!answer.trim()}
                    className="h-11 rounded-xl bg-[#0D1E56] px-5 font-semibold text-white hover:bg-[#162B70]"
                  >
                    Submit Answer
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-lg">
                      {getRatingIcon()}
                      <span className="text-lg font-medium">
                        Rating: {rating}
                      </span>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-[#0D1E56] mb-2">
                        💡 Improvement Tips:
                      </h4>
                      <ul className="space-y-1">
                        {getImprovementTips().map((tip, index) => (
                          <li key={index} className="flex items-start">
                            <span className="mr-2 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FB8CF]" />
                            <span className="text-slate-700">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {currentQuestion < questions.length - 1 ? (
                      <Button
                        onClick={nextQuestion}
                        className="h-11 rounded-xl bg-[#0D1E56] px-5 font-semibold text-white hover:bg-[#162B70]"
                      >
                        Next Question
                      </Button>
                    ) : (
                      <div className="text-center">
                        <p className="text-lg font-medium text-green-600 mb-4">
                          🎉 Congratulations! You've completed all interview
                          questions.
                        </p>
                        <Link href="/interview-prep/technical">
                          <Button className="h-11 rounded-xl bg-[#0D1E56] px-5 font-semibold text-white hover:bg-[#162B70]">
                            Practice Another Role
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
