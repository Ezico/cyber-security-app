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
      "How do you stay current with the latest cybersecurity threats and attack vectors in a SOC environment?",
    context:
      "SOC analysts need to be aware of emerging threats to effectively monitor and detect security incidents.",
  },
  {
    id: 2,
    question:
      "Describe your experience with SIEM tools and how you would use them to investigate a security alert.",
    context:
      "SIEM tools are fundamental to SOC operations for log analysis and threat detection.",
  },
  {
    id: 3,
    question:
      "Walk me through your process for triaging and investigating a high-priority security alert.",
    context:
      "Alert triage and investigation are core responsibilities of a SOC analyst.",
  },
  {
    id: 4,
    question:
      "How would you handle a critical zero-day vulnerability discovered in your organization's infrastructure?",
    context:
      "SOC analysts must be prepared to respond quickly to critical vulnerabilities.",
  },
  {
    id: 5,
    question:
      "What incident response frameworks and tools do you have hands-on experience with?",
    context:
      "Understanding incident response is crucial for SOC analyst roles.",
  },
];

export default function SOCAnalystInterview() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<{
    rating: string;
    tips: string[];
  }>();

  const handleSubmit = () => {
    if (!answer.trim()) return;

    // Improved rating logic
    const answerText = answer.trim().toLowerCase();
    const wordCount = answerText.split(/\s+/).length;

    // Check for relevant keywords based on current question
    const keywordScore = checkForKeywords(answerText, currentQuestion);

    // Check for meaningful content (not just "none", "no", "nothing", etc.)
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
        "Try to provide specific examples and technical knowledge.",
        "Research SOC analyst responsibilities and common tools used in the field.",
        "Even if you lack experience, discuss what you would do or how you would approach the situation.",
      ];
    } else if (wordCount >= 80 && keywordScore >= 3) {
      rating = "Super";
      tips = [
        "Excellent detailed response with relevant technical knowledge!",
        "Your answer demonstrates strong understanding of SOC operations.",
        "Consider adding specific examples or metrics to make it even stronger.",
        "Great use of industry terminology and concepts.",
      ];
    } else if (wordCount >= 40 && keywordScore >= 2) {
      rating = "Average";
      tips = [
        "Good foundation, but try to provide more specific details.",
        "Include concrete examples from your experience or training.",
        "Mention specific tools, frameworks, or methodologies you'd use.",
        "Expand on your reasoning and thought process.",
      ];
    } else if (wordCount >= 20 && keywordScore >= 1) {
      rating = "Average";
      tips = [
        "You're on the right track, but need more technical depth.",
        "Try to include more industry-specific terminology and concepts.",
        "Provide more detailed explanations of your approach.",
        "Consider mentioning specific tools or frameworks relevant to SOC work.",
      ];
    } else {
      rating = "Needs Practice";
      tips = [
        "Your response needs more technical detail and depth.",
        "Research common SOC analyst tools and procedures.",
        "Try to provide step-by-step approaches to the scenarios.",
        "Include specific examples of how you would handle the situation.",
      ];
    }

    setFeedback({ rating, tips });
    setSubmitted(true);
  };

  const checkForKeywords = (text: string, questionIndex: number): number => {
    const lowerText = text.toLowerCase();
    const keywordSets = [
      // Question 1: Staying current with threats
      [
        "threat intelligence",
        "feeds",
        "cve",
        "mitre",
        "osint",
        "vulnerability",
        "research",
        "sans",
        "nist",
        "blogs",
        "twitter",
        "conferences",
        "training",
      ],
      // Question 2: SIEM tools and investigation
      [
        "siem",
        "splunk",
        "elk",
        "qradar",
        "logs",
        "correlation",
        "alerts",
        "dashboard",
        "investigation",
        "analysis",
        "search",
        "query",
        "filter",
      ],
      // Question 3: Alert triage and investigation
      [
        "triage",
        "investigation",
        "escalation",
        "containment",
        "analysis",
        "timeline",
        "priority",
        "severity",
        "false positive",
        "incident",
        "response",
      ],
      // Question 4: Zero-day vulnerability
      [
        "zero-day",
        "patch",
        "mitigation",
        "vulnerability",
        "emergency",
        "response",
        "vendor",
        "disclosure",
        "containment",
        "isolation",
      ],
      // Question 5: Incident response frameworks
      [
        "nist",
        "sans",
        "incident response",
        "playbook",
        "forensics",
        "containment",
        "eradication",
        "recovery",
        "lessons learned",
        "documentation",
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
      <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
        <PageHeader back={{ href: "/interview-prep/technical", label: "Back to Technical Interview Prep" }} title="SOC Analyst Interview Prep" subtitle="Congratulations! You've completed all questions" />

        <main className="flex-1 container mx-auto px-4 py-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-green-50 border border-green-200 rounded-lg p-8 mb-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="font-display text-2xl font-extrabold text-emerald-800 mb-4">
                Interview Practice Complete!
              </h2>
              <p className="text-green-700 mb-6">
                You've successfully practiced all 5 SOC Analyst interview
                questions. Great job preparing for your cybersecurity career!
              </p>
              <div className="space-y-4">
                <Link href="/interview-prep/technical">
                  <Button className="bg-[#0D1E56] text-white hover:bg-[#0D1E56]/90 mr-4">
                    Practice More Roles
                  </Button>
                </Link>
                <Link href="/results/technical/soc-analyst">
                  <Button
                    variant="outline"
                    className="border-[#0D1E56] text-[#0D1E56] bg-transparent"
                  >
                    Back to Results
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </main>

        <SiteFooter />
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9FB] text-slate-900">
      <PageHeader back={{ href: "/interview-prep/technical", label: "Back to Technical Interview Prep" }} title="SOC Analyst Interview Prep" subtitle={<>Question {currentQuestion + 1} of {questions.length}</>} />

      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="max-w-3xl mx-auto">

          <div className="mb-6">
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-[#0D1E56] h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <Card className="mb-8 overflow-hidden rounded-3xl border-slate-200 bg-white shadow-sm">
            <CardHeader className="border-b border-slate-100 bg-[#F4F7FA]">
              <CardTitle className="text-xl">
                Interview Question {currentQuestion + 1}
              </CardTitle>
              <CardDescription className="text-sm font-semibold text-[#5B7A99]">
                {question.context}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <h3 className="font-display text-lg font-bold text-[#0D1E56] mb-4">
                {question.question}
              </h3>

              <div className="space-y-4">
                <Textarea
                  placeholder="Type your answer here... Be specific and include relevant technical details."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="min-h-[200px] text-base"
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
                      className="inline-flex h-11 items-center rounded-xl bg-[#0D1E56] px-5 font-semibold text-white hover:bg-[#162B70]"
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

      <SiteFooter />
    </div>
  );
}
