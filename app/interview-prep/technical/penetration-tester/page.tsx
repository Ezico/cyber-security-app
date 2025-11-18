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
      "How do you stay current with the latest penetration testing methodologies and vulnerability research?",
    context:
      "Penetration testers must continuously update their knowledge of new attack vectors and testing techniques.",
  },
  {
    id: 2,
    question:
      "Describe your approach to conducting a comprehensive network penetration test from reconnaissance to reporting.",
    context:
      "Understanding the full penetration testing lifecycle is essential for this role.",
  },
  {
    id: 3,
    question:
      "How would you test for and exploit common web application vulnerabilities like those in the OWASP Top 10?",
    context: "Web application testing is a core skill for penetration testers.",
  },
  {
    id: 4,
    question:
      "How would you handle discovering a critical zero-day vulnerability during a penetration test?",
    context:
      "Ethical handling of vulnerabilities and responsible disclosure are crucial.",
  },
  {
    id: 5,
    question:
      "What penetration testing frameworks, tools, and methodologies do you have hands-on experience with?",
    context: "Technical proficiency with industry-standard tools is expected.",
  },
];

export default function PenetrationTesterInterview() {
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
        "Try to provide specific examples and technical knowledge about penetration testing.",
        "Research common penetration testing methodologies and tools.",
        "Even if you lack experience, discuss what you would do or how you would approach the situation.",
      ];
    } else if (wordCount >= 80 && keywordScore >= 3) {
      rating = "Super";
      tips = [
        "Excellent detailed response with relevant penetration testing knowledge!",
        "Your answer demonstrates strong understanding of ethical hacking principles.",
        "Consider adding specific examples or real-world scenarios to enhance your response.",
        "Great use of industry terminology and methodologies.",
      ];
    } else if (wordCount >= 40 && keywordScore >= 2) {
      rating = "Average";
      tips = [
        "Good foundation, but try to provide more specific technical details.",
        "Include concrete examples of tools and methodologies you've used or studied.",
        "Mention specific frameworks like OWASP, NIST, or PTES.",
        "Expand on your testing approach and methodology.",
      ];
    } else if (wordCount >= 20 && keywordScore >= 1) {
      rating = "Average";
      tips = [
        "You're on the right track, but need more technical depth.",
        "Try to include more penetration testing specific terminology.",
        "Provide more detailed explanations of your testing approach.",
        "Consider mentioning specific tools or techniques used in penetration testing.",
      ];
    } else {
      rating = "Needs Practice";
      tips = [
        "Your response needs more technical detail and depth.",
        "Research common penetration testing tools and methodologies.",
        "Try to provide step-by-step approaches to testing scenarios.",
        "Include specific examples of how you would conduct tests or handle situations.",
      ];
    }

    setFeedback({ rating, tips });
    setSubmitted(true);
  };

  const checkForKeywords = (text: string, questionIndex: number): number => {
    const lowerText = text.toLowerCase();
    const keywordSets = [
      // Question 1: Staying current with methodologies
      [
        "cve",
        "exploit-db",
        "metasploit",
        "burp suite",
        "nmap",
        "research",
        "poc",
        "conferences",
        "training",
        "blogs",
        "twitter",
        "github",
      ],
      // Question 2: Network penetration testing approach
      [
        "reconnaissance",
        "scanning",
        "enumeration",
        "exploitation",
        "post-exploitation",
        "reporting",
        "nmap",
        "metasploit",
        "methodology",
        "ptes",
      ],
      // Question 3: Web application vulnerabilities
      [
        "owasp",
        "sql injection",
        "xss",
        "csrf",
        "burp suite",
        "zap",
        "web application",
        "vulnerability",
        "exploit",
        "payload",
      ],
      // Question 4: Zero-day handling
      [
        "zero-day",
        "responsible disclosure",
        "vendor",
        "patch",
        "ethics",
        "documentation",
        "coordination",
        "timeline",
        "cve",
      ],
      // Question 5: Frameworks and tools
      [
        "metasploit",
        "nmap",
        "burp suite",
        "kali linux",
        "ptes",
        "owasp",
        "nist",
        "framework",
        "methodology",
        "tools",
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
              Penetration Tester Interview Prep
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
                You've successfully practiced all 5 Penetration Tester interview
                questions. Great job preparing for your ethical hacking career!
              </p>
              <div className="space-y-4">
                <Link href="/interview-prep/technical">
                  <Button className="bg-[#0C1E56] hover:bg-[#0C1E56]/90 mr-4 text-white">
                    Practice More Roles
                  </Button>
                </Link>
                <Link href="/results/technical/penetration-tester">
                  <Button
                    variant="outline"
                    className="border-[#0C1E56] text-[#0C1E56] bg-transparent"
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
            Penetration Tester Interview Prep
          </h1>
          <p className="text-white text-center mt-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/interview-prep/technical"
            className="inline-flex items-center text-[#0C1E56] hover:text-[#0C1E56]/80 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Technical Interview Prep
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
              <CardTitle className="text-xl">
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
                  placeholder="Type your answer here... Be specific and include relevant technical details and methodologies."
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
