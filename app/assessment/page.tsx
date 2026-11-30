"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Lock,
  Shield,
  Star,
  Zap,
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/lib/supabase";
import CallUsButton from "@/components/CallUsButton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";

type Question = {
  id: string;
  question_text: string;
  type: string;
  options: string[];
};

type Section = {
  id: string;
  title: string;
  description: string;
  questions: Question[];
};

// Payment gate switch. The $5.99 Stripe checkout is required unless
// NEXT_PUBLIC_ASSESSMENT_PAYMENT_REQUIRED=false is set (useful for reviewing
// the assessment locally without paying).
const PAYMENT_REQUIRED =
  process.env.NEXT_PUBLIC_ASSESSMENT_PAYMENT_REQUIRED !== "false";

function AssessmentContent() {
  const router = useRouter();
  const [hasPaid, setHasPaid] = useState(!PAYMENT_REQUIRED);
  const [loading, setLoading] = useState(PAYMENT_REQUIRED);
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const params = useSearchParams();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const sections = [
    {
      title: "Personality Assessment",
      description: "Let's understand how you prefer to work and interact.",
      questions: [
        {
          id: "personality_1",
          question: "When solving problems, I prefer to:",
          options: [
            {
              value: "technical",
              label: "Dive into technical details and find concrete solutions",
            },
            {
              value: "strategic",
              label: "Look at the big picture and develop strategic approaches",
            },
          ],
        },
        {
          id: "personality_2",
          question: "I'm most energized when I'm:",
          options: [
            {
              value: "hands_on",
              label: "Working hands-on with tools and technologies",
            },
            {
              value: "planning",
              label: "Planning, organizing, and coordinating efforts",
            },
          ],
        },
        {
          id: "personality_3",
          question: "When learning something new, I prefer to:",
          options: [
            {
              value: "practical",
              label: "Practice and experiment until I master it",
            },
            {
              value: "conceptual",
              label: "Understand the concepts and principles first",
            },
          ],
        },
        {
          id: "personality_4",
          question: "In a team setting, I naturally tend to:",
          options: [
            {
              value: "specialist",
              label: "Focus deeply on my specific area of expertise",
            },
            {
              value: "generalist",
              label:
                "Connect different areas and coordinate between team members",
            },
          ],
        },
        {
          id: "personality_5",
          question: "I find more satisfaction in:",
          options: [
            {
              value: "building",
              label: "Building and implementing technical solutions",
            },
            {
              value: "guiding",
              label: "Guiding policy decisions and organizational improvements",
            },
          ],
        },
      ],
    },
    {
      title: "Skills Assessment",
      description: "Let's identify your current skills and strengths.",
      questions: [
        {
          id: "skills_1",
          question:
            "Rate your comfort level with computer systems and networks:",
          options: [
            {
              value: "high",
              label:
                "Very comfortable - I can troubleshoot and configure systems",
            },
            {
              value: "medium",
              label:
                "Moderately comfortable - I can use systems but not configure them",
            },
            {
              value: "low",
              label: "Basic user - I use computers but don't modify settings",
            },
          ],
        },
        {
          id: "skills_2",
          question:
            "How would you describe your experience with coding or scripting?",
          options: [
            {
              value: "experienced",
              label:
                "I've written code professionally or for personal projects",
            },
            {
              value: "some",
              label: "I've done some basic scripting or taken coding courses",
            },
            { value: "none", label: "I have little to no coding experience" },
          ],
        },
        {
          id: "skills_3",
          question: "How comfortable are you with analyzing data and reports?",
          options: [
            {
              value: "very",
              label:
                "Very comfortable - I enjoy finding patterns and insights in data",
            },
            {
              value: "somewhat",
              label:
                "Somewhat comfortable - I can review reports but prefer guidance",
            },
            {
              value: "not",
              label:
                "Not very comfortable - I prefer more straightforward information",
            },
          ],
        },
        {
          id: "skills_4",
          question:
            "How would you rate your communication and presentation skills?",
          options: [
            {
              value: "strong",
              label:
                "Strong - I'm confident presenting to groups and explaining complex topics",
            },
            {
              value: "moderate",
              label:
                "Moderate - I can communicate effectively but prefer smaller groups",
            },
            {
              value: "developing",
              label: "Developing - I'm working on improving these skills",
            },
          ],
        },
        {
          id: "skills_5",
          question:
            "How do you feel about documentation and process development?",
          options: [
            {
              value: "enjoy",
              label:
                "I enjoy creating clear documentation and structured processes",
            },
            {
              value: "neutral",
              label: "I can do it when needed but don't particularly enjoy it",
            },
            {
              value: "avoid",
              label: "I prefer to focus on other tasks when possible",
            },
          ],
        },
      ],
    },
    {
      title: "Experience Assessment",
      description: "Let's explore your background and previous experience.",
      questions: [
        {
          id: "experience_1",
          question:
            "What best describes your current or most recent professional role?",
          options: [
            {
              value: "technical",
              label: "Technical role (IT, development, engineering, etc.)",
            },
            {
              value: "business",
              label: "Business role (management, operations, finance, etc.)",
            },
            {
              value: "creative",
              label:
                "Creative role (design, content creation, marketing, etc.)",
            },
            { value: "other", label: "Other professional background" },
          ],
        },
        {
          id: "experience_2",
          question:
            "Have you ever been responsible for any security-related tasks in your work?",
          options: [
            { value: "primary", label: "Yes, as a primary part of my role" },
            {
              value: "secondary",
              label: "Yes, as a secondary responsibility",
            },
            {
              value: "minimal",
              label: "Minimally (following security policies)",
            },
            { value: "none", label: "No security responsibilities" },
          ],
        },
        {
          id: "experience_3",
          question:
            "Which of these activities have you performed professionally? (Select all that apply)",
          options: [
            { value: "project_management", label: "Project management" },
            { value: "risk_assessment", label: "Risk assessment" },
            {
              value: "technical_implementation",
              label: "Technical implementation",
            },
            { value: "training", label: "Training or education" },
            { value: "compliance", label: "Compliance or audit" },
          ],
          multiSelect: true,
        },
        {
          id: "experience_4",
          question: "What type of work environment do you prefer?",
          options: [
            { value: "hands_on", label: "Hands-on technical work" },
            { value: "strategic", label: "Strategic planning and oversight" },
            { value: "collaborative", label: "Collaborative team projects" },
            { value: "independent", label: "Independent problem-solving" },
          ],
        },
        {
          id: "experience_5",
          question: "What motivates you most in your career?",
          options: [
            {
              value: "technical_mastery",
              label: "Technical mastery and solving complex problems",
            },
            {
              value: "business_impact",
              label: "Making business impact and driving organizational change",
            },
            {
              value: "helping_others",
              label: "Helping others and sharing knowledge",
            },
            {
              value: "innovation",
              label: "Innovation and creating new solutions",
            },
          ],
        },
      ],
    },
  ];

  const currentSectionData = sections[currentSection];
  const currentQuestionData = currentSectionData?.questions[currentQuestion];

  const totalQuestions = sections.reduce(
    (acc, section) => acc + section.questions.length,
    0
  );
  const questionsAnswered = Object.keys(answers).length;
  const progress = (questionsAnswered / totalQuestions) * 100;

  useEffect(() => {
    if (!PAYMENT_REQUIRED) return;
    const verifyPayment = async () => {
      const sessionId = params.get("session_id");
      if (!sessionId) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/payments?session_id=${sessionId}`);

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const { valid, error } = await res.json();

        if (error) {
          throw new Error(error);
        }

        if (valid) {
          setHasPaid(true);
          setPaymentError(null);
        } else {
          setPaymentError(
            "Payment not completed. Please complete your purchase to access the assessment."
          );
        }
      } catch (error) {
        console.error("Payment verification error:", error);
        setPaymentError(
          error instanceof Error
            ? error.message
            : "An unexpected error occurred while verifying your payment. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };
    verifyPayment();
  }, [params]);

  const handlePayment = async () => {
    if (!email) return;

    setIsProcessing(true);
    setPaymentError(null);

    try {
      const res = await fetch("/api/stripe/assessment-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        throw new Error(`Payment request failed: ${res.status}`);
      }

      const { url, error } = await res.json();

      if (error) {
        throw new Error(error);
      }

      if (!url) {
        throw new Error("No payment URL received from server");
      }

      window.location.href = url;
    } catch (error) {
      console.error("Payment error:", error);
      setPaymentError(
        error instanceof Error
          ? `Payment failed: ${error.message}. Please try again.`
          : "An unexpected error occurred during payment. Please try again."
      );
      setIsPaymentModalOpen(false);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAnswer = (value: string | string[]) => {
    if (currentQuestionData.multiSelect) {
      const currentAnswers =
        (answers[currentQuestionData.id] as string[]) || [];

      if (Array.isArray(value)) {
        setAnswers({
          ...answers,
          [currentQuestionData.id]: value,
        });
      } else {
        const newAnswers = currentAnswers.includes(value)
          ? currentAnswers.filter((item) => item !== value)
          : [...currentAnswers, value];

        setAnswers({
          ...answers,
          [currentQuestionData.id]: newAnswers,
        });
      }
    } else {
      setAnswers({
        ...answers,
        [currentQuestionData.id]: value,
      });
    }
  };

  const calculateResults = () => {
    let technicalScore = 0;
    let nonTechnicalScore = 0;
    // Scoring logic (same as before)
    if (answers.personality_1 === "technical") technicalScore += 2;
    if (answers.personality_1 === "strategic") nonTechnicalScore += 2;
    if (answers.personality_2 === "hands_on") technicalScore += 2;
    if (answers.personality_2 === "planning") nonTechnicalScore += 2;
    if (answers.personality_3 === "practical") technicalScore += 1;
    if (answers.personality_3 === "conceptual") nonTechnicalScore += 1;
    if (answers.personality_4 === "specialist") technicalScore += 1;
    if (answers.personality_4 === "generalist") nonTechnicalScore += 1;
    if (answers.personality_5 === "building") technicalScore += 2;
    if (answers.personality_5 === "guiding") nonTechnicalScore += 2;

    if (answers.skills_1 === "high") technicalScore += 3;
    if (answers.skills_1 === "medium") technicalScore += 1;
    if (answers.skills_2 === "experienced") technicalScore += 3;
    if (answers.skills_2 === "some") technicalScore += 1;
    if (answers.skills_3 === "very") technicalScore += 1;
    if (answers.skills_4 === "strong") nonTechnicalScore += 2;
    if (answers.skills_5 === "enjoy") nonTechnicalScore += 2;

    if (answers.experience_1 === "technical") technicalScore += 2;
    if (answers.experience_1 === "business") nonTechnicalScore += 2;
    if (answers.experience_2 === "primary") technicalScore += 2;
    if (answers.experience_2 === "secondary") technicalScore += 1;

    const experienceActivities = (answers.experience_3 as string[]) || [];
    if (experienceActivities.includes("technical_implementation"))
      technicalScore += 2;
    if (experienceActivities.includes("project_management"))
      nonTechnicalScore += 2;
    if (experienceActivities.includes("compliance")) nonTechnicalScore += 2;

    if (answers.experience_4 === "hands_on") technicalScore += 2;
    if (answers.experience_4 === "strategic") nonTechnicalScore += 2;
    if (answers.experience_5 === "technical_mastery") technicalScore += 2;
    if (answers.experience_5 === "business_impact") nonTechnicalScore += 2;

    const roleCategory =
      technicalScore > nonTechnicalScore ? "technical" : "non-technical";
    const recommendedRole =
      roleCategory === "technical" ? "SOC Analyst" : "GRC Specialist";
    const matchScore = Math.max(technicalScore, nonTechnicalScore);

    return { roleCategory, recommendedRole, matchScore };
  };

  const submitAssessment = async () => {
    setIsSubmitting(true);

    try {
      const results = calculateResults();
      // Separate answers by section
      const personalityResponses = Object.fromEntries(
        Object.entries(answers).filter(([key]) =>
          key.startsWith("personality_")
        )
      );
      const skillsResponses = Object.fromEntries(
        Object.entries(answers).filter(([key]) => key.startsWith("skills_"))
      );
      const experienceResponses = Object.fromEntries(
        Object.entries(answers).filter(([key]) => key.startsWith("experience_"))
      );

      // Prepare the data to insert
      const assessmentData = {
        personality_responses: personalityResponses,
        skills_responses: skillsResponses,
        experience_responses: experienceResponses,
        recommended_role: results.recommendedRole,
        role_category: results.roleCategory,
        match_score: results.matchScore,
        completed_at: new Date().toISOString(),
        user_agent:
          typeof navigator !== "undefined" ? navigator.userAgent : "Unknown",
      };

      console.log("Attempting to save assessment data:", assessmentData);

      // Attempt to insert the assessment data
      const { data, error } = await supabase.rpc("submit_assessment", {
        p_company_id: null,
        p_personality: assessmentData.personality_responses,
        p_skills: assessmentData.skills_responses,
        p_experience: assessmentData.experience_responses,
        p_recommended_role: assessmentData.recommended_role,
        p_role_category: assessmentData.role_category,
        p_match_score: assessmentData.match_score,
        p_user_agent: assessmentData.user_agent,
      });

      if (error) {
        console.error("Error saving assessment:", error);
        alert(
          `Assessment completed but couldn't save to database. Error: ${error.message}. Your results will still be shown.`
        );
      } else {
        console.log("Assessment saved successfully:", data);
      }

      // Store results in sessionStorage for the results page (regardless of DB save success)
      sessionStorage.setItem(
        "assessmentResults",
        JSON.stringify({
          ...results,
          answers,
          timestamp: new Date().toISOString(),
        })
      );

      const insertedId = data as string; // submit_assessment returns the new id
      if (!insertedId) throw new Error("Assessment was not saved");
      router.push(`/matching-single?id=${insertedId}`);
      // console.log("Redirecting to matching page with ID:", insertedId);
    } catch (error) {
      console.error("Unexpected error submitting assessment:", error);

      const results = calculateResults();
      sessionStorage.setItem(
        "assessmentResults",
        JSON.stringify({
          ...results,
          answers,
          timestamp: new Date().toISOString(),
        })
      );

      alert(
        "Assessment completed but couldn't save to database. Your results will still be shown."
      );
      router.push("/matching");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentQuestion < currentSectionData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      setCurrentQuestion(0);
    } else {
      submitAssessment();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
      setCurrentQuestion(sections[currentSection - 1].questions.length - 1);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0C1E56]"></div>
      </div>
    );
  }

  if (!hasPaid) {
    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Error Alert */}
            {paymentError && (
              <div className="mb-8">
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {paymentError}
                    <div className="mt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPaymentError(null)}
                        className="mr-2"
                      >
                        Dismiss
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => setIsPaymentModalOpen(true)}
                      >
                        Try Again
                      </Button>
                    </div>
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {/* Header */}
            <header className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Shield className="h-4 w-4" />
                Professional Career Assessment
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Discover Your Perfect
                <span className="text-[#0C1E56] block">
                  Cybersecurity Career Path
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Take our comprehensive assessment and get personalized career
                recommendations based on your skills, personality, and
                experience.
              </p>
            </header>

            {/* Benefits Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <Card className="text-center p-6 border-2 border-transparent hover:border-blue-200 transition-all">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  15-Minute Assessment
                </h3>
                <p className="text-gray-600">
                  Quick but comprehensive evaluation of your strengths
                </p>
              </Card>

              <Card className="text-center p-6 border-2 border-transparent hover:border-blue-200 transition-all">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Personalized Results
                </h3>
                <p className="text-gray-600">
                  Get specific role recommendations tailored to you
                </p>
              </Card>

              <Card className="text-center p-6 border-2 border-transparent hover:border-blue-200 transition-all">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Actionable Insights
                </h3>
                <p className="text-gray-600">
                  Clear next steps to advance your cybersecurity career
                </p>
              </Card>
            </div>

            {/* Pricing Card */}
            <div className="max-w-md mx-auto">
              <Card className="relative overflow-hidden border-2 border-blue-200 shadow-xl">
                <div className="absolute top-0 right-0 bg-[#0C1E56] text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                  ONE-TIME FEE
                </div>
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl flex items-center justify-center gap-2">
                    <Lock className="h-5 w-5" />
                    Access Full Assessment
                  </CardTitle>
                  <CardDescription>
                    One-time payment to take the assessment and receive your
                    results
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-gray-900">
                      $5.99
                    </span>
                    <span className="text-gray-600">per assessment</span>
                  </div>

                  <div className="space-y-3 text-left">
                    <div className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-green-500" />
                      <span className="text-sm">
                        15-minute comprehensive assessment
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-green-500" />
                      <span className="text-sm">
                        Personalized career recommendations
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-green-500" />
                      <span className="text-sm">
                        Technical vs GRC role analysis
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-green-500" />
                      <span className="text-sm">Detailed results report</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => {
                      setPaymentError(null); // Clear any previous errors
                      setIsPaymentModalOpen(true);
                    }}
                    className="w-full py-6 text-lg bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] hover:from-[#0C1E56]/90 hover:to-[#9FB8CF]/90 text-white"
                    size="lg"
                  >
                    <Zap className="mr-2 h-5 w-5" />
                    Start Assessment - $5.99
                  </Button>
                </CardFooter>
              </Card>

              {/* Trust Indicators */}
              <div className="text-center mt-6 space-y-2">
                <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Shield className="h-4 w-4" />
                    Secure Payment
                  </div>
                  <div>•</div>
                  <div>One-time Fee</div>
                </div>
                <p className="text-xs text-gray-500">
                  Join thousands of cybersecurity professionals who found their
                  path
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Modal */}
        <Dialog open={isPaymentModalOpen} onOpenChange={setIsPaymentModalOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Start Your Assessment
              </DialogTitle>
              <DialogDescription>
                Enter your email to proceed with payment and begin your
                cybersecurity career assessment.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                />
                <p className="text-xs text-gray-500">
                  We'll send your payment reciept to this email.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Assessment Fee</span>
                  <span className="font-semibold">$5.99</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Payment Type</span>
                  <span className="text-blue-600 font-semibold">
                    One-time payment
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  Pay once to take this assessment and receive your personalized
                  results
                </div>
              </div>

              <Button
                onClick={handlePayment}
                disabled={!email || isProcessing}
                className="w-full py-6 bg-[#0C1E56] hover:bg-[#0C1E56]/90 text-white"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="mr-2 h-4 w-4" />
                    Pay $5.99 & Start Assessment
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-gray-500">
                Secure payment processed by Stripe. Your data is protected and
                never shared.
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  const canProceed =
    currentQuestionData &&
    (currentQuestionData.multiSelect
      ? ((answers[currentQuestionData.id] as string[]) || []).length > 0
      : !!answers[currentQuestionData.id]);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-gradient-to-r from-[#0C1E56] to-[#9FB8CF] py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
            Cyber Career Paths Finder
          </h1>
          <p className="text-white text-center mt-2">Career Assessment</p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-500">Progress</span>
              <span className="text-sm font-medium">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-[#0C1E56] h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>{currentSectionData?.title}</CardTitle>
              <CardDescription>
                {currentSectionData?.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {currentQuestionData && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">
                    {currentQuestionData.question}
                  </h3>

                  {currentQuestionData.multiSelect ? (
                    <div className="space-y-3">
                      {currentQuestionData.options.map((option) => {
                        const currentAnswers =
                          (answers[currentQuestionData.id] as string[]) || [];
                        return (
                          <div
                            key={option.value}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={option.value}
                              checked={currentAnswers.includes(option.value)}
                              onCheckedChange={() => handleAnswer(option.value)}
                            />
                            <Label
                              htmlFor={option.value}
                              className="cursor-pointer"
                            >
                              {option.label}
                            </Label>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <RadioGroup
                      value={answers[currentQuestionData.id] as string}
                      onValueChange={handleAnswer}
                      className="space-y-3"
                    >
                      {currentQuestionData.options.map((option) => (
                        <div
                          key={option.value}
                          className="flex items-center space-x-2"
                        >
                          <RadioGroupItem
                            value={option.value}
                            id={option.value}
                          />
                          <Label
                            htmlFor={option.value}
                            className="cursor-pointer"
                          >
                            {option.label}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentSection === 0 && currentQuestion === 0}
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
              </Button>

              <Button
                onClick={handleNext}
                disabled={!canProceed || isSubmitting}
                className="bg-[#0C1E56] hover:bg-[#0C1E56]/90 text-white"
              >
                {isSubmitting
                  ? "Saving..."
                  : currentSection === sections.length - 1 &&
                    currentQuestion === currentSectionData.questions.length - 1
                  ? "See Results"
                  : "Next"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>

          <div className="mt-5 flex justify-center">
            <br />
            <CallUsButton
              title={"Need help? give us a call"}
              link={"https://cybercareerpaths.as.me/"}
            />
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

export default function AssessmentWithDB() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0C1E56]"></div>
        </div>
      }
    >
      <AssessmentContent />
    </Suspense>
  );
}
