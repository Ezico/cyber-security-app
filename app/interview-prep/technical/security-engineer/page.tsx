"use client";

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
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
            Security Engineer Interview Prep
          </h1>
          <p className="text-white text-center mt-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/interview-prep/technical"
            className="inline-flex items-center text-[#0C1E56] hover:text-[#0C1E56]/80 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Technical Interview Prep
          </Link>

          <Card className="shadow-lg mb-8">
            <CardHeader className="bg-[#9FB8CF] border-b border-[#9FB8CF]/20">
              <CardTitle className="text-2xl text-[#0C1E56]">
                Interview Question
              </CardTitle>
              <CardDescription className="text-black">
                Take your time to provide a thoughtful, detailed answer
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-800 mb-4">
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
                    className="bg-[#0C1E56] text-white hover:bg-[#0C1E56]/90"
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
                      <h4 className="font-medium text-[#0C1E56] mb-2">
                        💡 Improvement Tips:
                      </h4>
                      <ul className="space-y-1">
                        {getImprovementTips().map((tip, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-[#0C1E56] mr-2">•</span>
                            <span className="text-gray-700">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {currentQuestion < questions.length - 1 ? (
                      <Button
                        onClick={nextQuestion}
                        className="bg-[#0C1E56] text-white hover:bg-[#0C1E56]/90"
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
                          <Button className="bg-[#0C1E56] text-white hover:bg-[#0C1E56]/90">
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

      <footer className="bg-[#0C1E56] py-4">
        <div className="container mx-auto px-4 text-center text-white text-sm">
          © {new Date().getFullYear()} Cyber Career Paths Finder. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}
