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
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  XCircle,
} from "lucide-react";

const questions = [
  {
    id: 1,
    question:
      "How do you stay current with the latest security threats and training methodologies to keep your programs effective?",
    context:
      "Security trainers must maintain current knowledge of both security and educational best practices.",
  },
  {
    id: 2,
    question:
      "Describe your approach to designing a comprehensive security awareness training program for a diverse workforce.",
    context:
      "Program design is a fundamental skill for security awareness trainers.",
  },
  {
    id: 3,
    question:
      "How would you handle resistance from employees who view security training as unnecessary or burdensome?",
    context:
      "Change management and engagement are critical for training success.",
  },
  {
    id: 4,
    question:
      "Walk me through how you would measure the effectiveness of a security awareness training program.",
    context:
      "Metrics and evaluation are essential for demonstrating training value.",
  },
  {
    id: 5,
    question:
      "How do you adapt your training delivery style for different audiences (executives, technical staff, general employees)?",
    context: "Audience adaptation is crucial for effective security training.",
  },
];

export default function SecurityTrainerInterview() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<{
    rating: string;
    tips: string[];
  }>();

  const handleSubmit = () => {
    if (!answer.trim()) return;

    const answerText = answer.trim().toLowerCase();
    const wordCount = answerText.split(/\s+/).length;
    const keywordScore = checkForKeywords(answerText, currentQuestion);

    const hasSubstantiveContent =
      !/(^(none|no|nothing|n\/a|not applicable|idk|i don't know)\.?$)/.test(
        answerText
      ) &&
      wordCount > 3 &&
      answerText.length > 20;

    let rating = "Needs Practice";
    let tips: string[] = [];

    if (!hasSubstantiveContent || wordCount < 5) {
      rating = "Needs Practice";
      tips = [
        "Your response needs more detail and substance.",
        "Try to provide specific examples and demonstrate knowledge of training concepts.",
        "Research security awareness training best practices.",
        "Even without experience, discuss how you would approach the situation.",
      ];
    } else if (wordCount >= 80 && keywordScore >= 3) {
      rating = "Super";
      tips = [
        "Excellent detailed response with relevant training knowledge!",
        "Your answer demonstrates strong understanding of adult learning and security awareness.",
        "Consider adding specific examples or metrics to strengthen your response.",
        "Great use of training terminology and methodologies.",
      ];
    } else if (wordCount >= 40 && keywordScore >= 2) {
      rating = "Average";
      tips = [
        "Good foundation, but try to provide more specific details.",
        "Include concrete examples from your experience or training background.",
        "Mention specific training methods, tools, or evaluation techniques.",
        "Expand on your approach to engaging different audiences.",
      ];
    } else {
      rating = "Needs Practice";
      tips = [
        "Your response needs more depth and training-specific knowledge.",
        "Research adult learning principles and instructional design.",
        "Try to provide step-by-step approaches to training scenarios.",
        "Include specific examples of how you would engage learners.",
      ];
    }

    setFeedback({ rating, tips });
    setSubmitted(true);
  };

  const checkForKeywords = (text: string, questionIndex: number): number => {
    const lowerText = text.toLowerCase();
    const keywordSets = [
      // Question 1: Staying current
      [
        "threats",
        "phishing",
        "social engineering",
        "training",
        "webinars",
        "conferences",
        "research",
        "updates",
        "trends",
        "methodologies",
      ],
      // Question 2: Program design
      [
        "program",
        "curriculum",
        "learning objectives",
        "adult learning",
        "engagement",
        "interactive",
        "modules",
        "assessment",
        "design",
      ],
      // Question 3: Handling resistance
      [
        "resistance",
        "engagement",
        "motivation",
        "buy-in",
        "communication",
        "benefits",
        "relevance",
        "culture",
        "change management",
      ],
      // Question 4: Measuring effectiveness
      [
        "metrics",
        "kpis",
        "assessment",
        "evaluation",
        "testing",
        "behavior change",
        "phishing simulation",
        "reporting",
        "roi",
      ],
      // Question 5: Audience adaptation
      [
        "audience",
        "executives",
        "technical",
        "tailored",
        "communication",
        "level",
        "presentation",
        "customized",
        "stakeholders",
      ],
    ];

    const relevantKeywords = keywordSets[questionIndex] || [];
    let score = 0;

    relevantKeywords.forEach((keyword) => {
      if (lowerText.includes(keyword)) {
        score++;
      }
    });

    return score;
  };

  const nextQuestion = () => {
    setCurrentQuestion((prev) => prev + 1);
    setAnswer("");
    setSubmitted(false);
    setFeedback(undefined);
  };

  const getRatingIcon = (rating: string) => {
    switch (rating) {
      case "Super":
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case "Average":
        return <AlertCircle className="h-6 w-6 text-yellow-500" />;
      default:
        return <XCircle className="h-6 w-6 text-red-500" />;
    }
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case "Super":
        return "text-green-600 bg-green-50 border-green-200";
      case "Average":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      default:
        return "text-red-600 bg-red-50 border-red-200";
    }
  };

  if (currentQuestion >= questions.length) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
              Security Trainer Interview Prep
            </h1>
            <p className="text-white text-center mt-2">
              Congratulations! You've completed all questions
            </p>
          </div>
        </header>

        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-green-800 mb-4">
                Interview Practice Complete!
              </h2>
              <p className="text-green-700 mb-6">
                You've successfully practiced all 5 Security Trainer interview
                questions. Great job preparing for your training and education
                career!
              </p>
              <div className="space-y-4">
                <Link href="/interview-prep/non-technical">
                  <Button className="bg-[#0C1E56] text-white hover:bg-[#0C1E56]/90 mr-4">
                    Practice More Roles
                  </Button>
                </Link>
                <Link href="/results/non-technical/security-trainer">
                  <Button
                    variant="outline"
                    className="border-[#0C1E56]  text-[#0C1E56] bg-transparent"
                  >
                    Back to Results
                  </Button>
                </Link>
              </div>
            </div>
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

  const question = questions[currentQuestion];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
            Security Trainer Interview Prep
          </h1>
          <p className="text-white text-center mt-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/interview-prep/non-technical"
            className="inline-flex items-center text-[#0C1E56] hover:text-[#0C1E56]/80 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Non-Technical Interview Prep
          </Link>

          <div className="mb-6">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-[#0C1E56] h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <Card className="shadow-lg mb-8">
            <CardHeader className="bg-[#9FB8CF] border-b border-[#9FB8CF]/20">
              <CardTitle className="text-xl text-black">
                Interview Question {currentQuestion + 1}
              </CardTitle>
              <CardDescription className="text-black">
                {question.context}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">
                {question.question}
              </h3>

              <div className="space-y-4">
                <Textarea
                  placeholder="Type your answer here... Include specific examples and demonstrate your knowledge of training and adult learning principles."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="min-h-[200px] text-base"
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
                    {feedback && (
                      <div
                        className={`border rounded-lg p-4 ${getRatingColor(
                          feedback.rating
                        )}`}
                      >
                        <div className="flex items-center gap-2 mb-3">
                          {getRatingIcon(feedback.rating)}
                          <span className="font-bold text-lg">
                            Rating: {feedback.rating}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-medium">Improvement Tips:</h4>
                          <ul className="space-y-1">
                            {feedback.tips.map((tip, index) => (
                              <li key={index} className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={nextQuestion}
                      className="bg-[#0C1E56] text-white hover:bg-[#0C1E56]/90 inline-flex items-center"
                    >
                      {currentQuestion < questions.length - 1
                        ? "Next Question"
                        : "Complete Interview"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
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
