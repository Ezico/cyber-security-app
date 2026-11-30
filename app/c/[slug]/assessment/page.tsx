"use client";

import CompanyNotFound from "@/components/CompanyNotFound";
import { supabaseAdmin } from "@/utils/supabase";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState, useMemo } from "react";

// Types and mock data (same as before)
type Question = {
  id: string;
  question: string;
  options: { value: string; label: string }[];
  multiSelect?: boolean;
};

type Section = {
  title: string;
  description: string;
  questions: Question[];
};

const MOCK_COMPANY = {
  id: "mock-company-1",
  slug: "techcorp",
  name: "TechCorp Inc.",
  logo_url:
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
  branding_colors: {
    primary: "#07553B",
    secondary: "#CED46A",
  },
  website_url: "https://techcorp.example",
};

// Your existing sections data
const sections: Section[] = [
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
        question: "Rate your comfort level with computer systems and networks:",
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
            label: "I've written code professionally or for personal projects",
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
            label: "Creative role (design, content creation, marketing, etc.)",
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
          { value: "secondary", label: "Yes, as a secondary responsibility" },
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
        multiSelect: true,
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

// Landing Page Component
const AssessmentLandingPage = ({
  company,
  onStartAssessment,
}: {
  company: any;
  onStartAssessment: () => void;
}) => {
  const primaryColor = company?.branding_colors?.primary || "#0C1E56";
  const secondaryColor = company?.branding_colors?.secondary || "#9FB8CF";

  const brandStyles = useMemo(
    () => ({
      mainGradient: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
      subtleGradient: `linear-gradient(135deg, ${primaryColor}15 0%, ${secondaryColor}15 100%)`,
    }),
    [primaryColor, secondaryColor]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-8">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <header
          className="relative overflow-hidden rounded-2xl shadow-lg mb-8"
          style={{ background: brandStyles.mainGradient }}
        >
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="relative p-8 text-center">
            <div className="flex justify-center mb-6">
              <div
                className="w-20 h-20 rounded-2xl backdrop-blur-sm flex items-center justify-center p-2 border-2"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                  borderColor: "rgba(255, 255, 255, 0.3)",
                }}
              >
                {company?.logo_url ? (
                  <img
                    src={company.logo_url}
                    alt={company.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                ) : (
                  <div
                    className="w-16 h-16 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "rgba(255, 255, 255, 0.3)" }}
                  >
                    <span className="text-white text-3xl font-bold">
                      {company?.name?.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Career Assessment
            </h1>
            <p className="text-white/90 text-lg">
              Welcome to {company?.name}'s Cybersecurity Career Assessment
            </p>
          </div>
        </header>

        {/* Content Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* What to Expect */}
          <div
            className="bg-white rounded-2xl shadow-sm p-6 border"
            style={{ borderColor: `${primaryColor}20` }}
          >
            <div className="text-center mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ backgroundColor: `${primaryColor}10` }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: primaryColor }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3
                className="font-semibold text-lg"
                style={{ color: primaryColor }}
              >
                What to Expect
              </h3>
            </div>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>
                15-20 minute assessment
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>3
                sections with 5 questions each
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>
                Personalized career recommendations
              </li>
            </ul>
          </div>

          {/* How It Works */}
          <div
            className="bg-white rounded-2xl shadow-sm p-6 border"
            style={{ borderColor: `${secondaryColor}20` }}
          >
            <div className="text-center mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ backgroundColor: `${secondaryColor}10` }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: secondaryColor }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3
                className="font-semibold text-lg"
                style={{ color: secondaryColor }}
              >
                How It Works
              </h3>
            </div>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>
                Answer questions about your preferences
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>
                No right or wrong answers
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>
                Get matched with ideal roles
              </li>
            </ul>
          </div>

          {/* Your Privacy */}
          <div
            className="bg-white rounded-2xl shadow-sm p-6 border"
            style={{ borderColor: `${primaryColor}20` }}
          >
            <div className="text-center mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ backgroundColor: `${primaryColor}10` }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: primaryColor }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3
                className="font-semibold text-lg"
                style={{ color: primaryColor }}
              >
                Your Privacy
              </h3>
            </div>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>
                Responses are confidential
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>
                Data is securely encrypted
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gray-300 mr-3"></span>
                Used only for career matching
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div
          className="bg-white rounded-2xl shadow-sm p-8 text-center border"
          style={{ borderColor: `${primaryColor}20` }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Discover Your Career Path?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            This assessment will help match your unique skills, interests, and
            personality with ideal cybersecurity roles. Your results will
            provide personalized career recommendations and next steps.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onStartAssessment}
              className="px-8 py-4 text-white rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-3"
              style={{ backgroundColor: primaryColor }}
            >
              <span>Start Assessment</span>
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>

            <button className="px-6 py-4 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Learn More About Careers
            </button>
          </div>

          <div className="mt-6 text-sm text-gray-500">
            <p>
              Approximate time: 15-20 minutes • All responses are confidential
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Enhanced Assessment Component with Mobile Optimizations
const EnhancedAssessment = ({
  company,
  onComplete,
}: {
  company: any;
  onComplete: () => void;
}) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const primaryColor = company?.branding_colors?.primary || "#0C1E56";
  const secondaryColor = company?.branding_colors?.secondary || "#9FB8CF";

  const brandStyles = useMemo(
    () => ({
      mainGradient: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
      progressGradient: `linear-gradient(90deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
    }),
    [primaryColor, secondaryColor]
  );

  const currentSectionData = sections[currentSection];
  const currentQuestionData = currentSectionData?.questions[currentQuestion];

  const totalQuestions = sections.reduce(
    (acc, s) => acc + s.questions.length,
    0
  );
  const questionsAnswered = Object.keys(answers).length;
  const progress = (questionsAnswered / totalQuestions) * 100;
  const sectionProgress =
    ((currentQuestion + 1) / currentSectionData?.questions.length) * 100;

  const handleAnswer = (value: string | string[]) => {
    if (!currentQuestionData) return;

    if (currentQuestionData.multiSelect) {
      const currentAnswers =
        (answers[currentQuestionData.id] as string[]) || [];
      const newAnswers = currentAnswers.includes(value as string)
        ? currentAnswers.filter((item) => item !== value)
        : [...currentAnswers, value as string];
      setAnswers({ ...answers, [currentQuestionData.id]: newAnswers });
    } else {
      setAnswers({ ...answers, [currentQuestionData.id]: value });
    }
  };

  const canProceed =
    currentQuestionData &&
    (currentQuestionData.multiSelect
      ? ((answers[currentQuestionData.id] as string[]) || []).length > 0
      : !!answers[currentQuestionData.id]);

  // Enhanced keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (canProceed) {
          handleNext();
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [canProceed]);
  const handleNext = () => {
    if (!currentQuestionData) return;
    if (currentQuestion < currentSectionData.questions.length - 1) {
      setCurrentQuestion((q) => q + 1);
    } else if (currentSection < sections.length - 1) {
      setCurrentSection((s) => s + 1);
      setCurrentQuestion(0);
    } else {
      submitAssessment();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((q) => q - 1);
    } else if (currentSection > 0) {
      setCurrentSection((s) => s - 1);
      setCurrentQuestion(sections[currentSection - 1].questions.length - 1);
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
        company_id: company.id,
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
      // (saved through a database function so visitors never need direct table access)
      const { data, error } = await supabaseAdmin.rpc("submit_assessment", {
        p_company_id: assessmentData.company_id,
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
      router.push(`/matching/${company.slug}?id=${insertedId}`);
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

  // Mobile-optimized progress stepper
  const MobileProgressStepper = () => (
    <div className="lg:hidden mb-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium" style={{ color: primaryColor }}>
          Section {currentSection + 1} of {sections.length}
        </span>
        <span className="text-sm font-medium" style={{ color: primaryColor }}>
          Q{currentQuestion + 1}/{currentSectionData?.questions.length}
        </span>
      </div>
      <div className="flex space-x-1">
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="flex-1 flex space-x-1">
            {section.questions.map((_, questionIndex) => {
              const isCompleted =
                sectionIndex < currentSection ||
                (sectionIndex === currentSection &&
                  questionIndex <= currentQuestion);
              const isCurrent =
                sectionIndex === currentSection &&
                questionIndex === currentQuestion;

              return (
                <div
                  key={questionIndex}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    isCompleted
                      ? isCurrent
                        ? "bg-blue-500"
                        : "bg-green-500"
                      : "bg-gray-200"
                  }`}
                  style={{
                    backgroundColor: isCompleted
                      ? isCurrent
                        ? primaryColor
                        : secondaryColor
                      : "#E5E7EB",
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Enhanced Header */}
      <header
        className="sticky top-0 z-10 shadow-lg"
        style={{ background: brandStyles.mainGradient }}
      >
        <div className="container max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-20 h-20 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center">
                {company?.logo_url ? (
                  <img
                    src={company.logo_url}
                    alt={company.name}
                    className="w-17 h-17 rounded object-cover"
                  />
                ) : (
                  <span className="text-white font-bold text-lg">
                    {company?.name?.charAt(0)}
                  </span>
                )}
              </div>
              <div className="text-white">
                {/* <div className="font-semibold text-sm">Assessment</div> */}
                <div className="text-white/80 text-lg">{company?.name}</div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-white/80 text-sm">Progress</div>
              <div className="text-white font-bold">
                {Math.round(progress)}%
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Mobile Progress Stepper */}
          <MobileProgressStepper />

          {/* Desktop Progress Section */}
          <div className="hidden lg:grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div
              className="bg-white rounded-2xl shadow-sm p-6 border"
              style={{ borderColor: `${primaryColor}20` }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-gray-600">
                  Overall Progress
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ color: primaryColor }}
                >
                  {questionsAnswered}/{totalQuestions}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all duration-500"
                  style={{
                    width: `${progress}%`,
                    background: brandStyles.progressGradient,
                  }}
                />
              </div>
            </div>

            <div
              className="bg-white rounded-2xl shadow-sm p-6 border"
              style={{ borderColor: `${secondaryColor}20` }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-gray-600">
                  Current Section
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ color: secondaryColor }}
                >
                  {currentQuestion + 1}/{currentSectionData?.questions.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all duration-500"
                  style={{
                    width: `${sectionProgress}%`,
                    backgroundColor: secondaryColor,
                  }}
                />
              </div>
            </div>

            <div
              className="bg-white rounded-2xl shadow-sm p-6 border"
              style={{ borderColor: `${primaryColor}20` }}
            >
              <div className="text-sm font-medium text-gray-600 mb-2">
                Current Section
              </div>
              <div className="font-semibold" style={{ color: primaryColor }}>
                {currentSectionData?.title}
              </div>
            </div>
          </div>

          {/* Question Card */}
          <div
            className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6 border"
            style={{ borderColor: `${primaryColor}15` }}
          >
            <div
              className="p-6 md:p-8 border-b"
              style={{ borderColor: `${primaryColor}10` }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-sm font-medium text-white"
                  style={{ backgroundColor: primaryColor }}
                >
                  Question {currentQuestion + 1}
                </span>
                {currentQuestionData?.multiSelect && (
                  <span
                    className="px-3 py-1 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: `${secondaryColor}20`,
                      color: secondaryColor,
                    }}
                  >
                    Select all that apply
                  </span>
                )}
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                {currentQuestionData?.question}
              </h2>
            </div>

            {/* Enhanced Options with Better Mobile Targets */}
            <div className="p-4 md:p-8">
              <div className="space-y-3">
                {currentQuestionData?.options.map((option, index) => {
                  const isSelected = currentQuestionData.multiSelect
                    ? (
                        (answers[currentQuestionData.id] as string[]) || []
                      ).includes(option.value)
                    : answers[currentQuestionData.id] === option.value;

                  return (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className={`
  w-full text-left p-4 md:p-6 rounded-xl border-2 transition-all duration-200
  focus:outline-none focus:ring-4
  ${isSelected ? "ring-4" : ""}
`}
                      style={{
                        borderColor: isSelected ? primaryColor : "#E5E7EB",
                        backgroundColor: isSelected
                          ? `${primaryColor}08`
                          : "transparent",
                        boxShadow: `0 0 0 4px ${
                          isSelected ? primaryColor + "50" : "transparent"
                        }`,
                      }}
                      aria-checked={isSelected}
                      role={
                        currentQuestionData.multiSelect ? "checkbox" : "radio"
                      }
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleAnswer(option.value);
                        }
                      }}
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all"
                          style={{
                            borderColor: isSelected ? primaryColor : "#D1D5DB",
                            backgroundColor: isSelected
                              ? primaryColor
                              : "transparent",
                            borderRadius: currentQuestionData.multiSelect
                              ? "4px"
                              : "50%",
                          }}
                          aria-hidden="true"
                        >
                          {isSelected && (
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </div>
                        <div className="flex-1">
                          <span className="text-gray-900 font-medium leading-relaxed text-base md:text-lg">
                            {option.label}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Enhanced Navigation with Mobile Optimizations */}
            <div
              className="px-4 md:px-8 py-4 bg-gray-50 border-t"
              style={{ borderColor: `${primaryColor}10` }}
            >
              <div className="flex items-center justify-between">
                <button
                  onClick={handlePrevious}
                  disabled={currentSection === 0 && currentQuestion === 0}
                  className={`
                    px-4 md:px-8 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 border
                    min-h-[44px] min-w-[44px] // Mobile touch target size
                    ${
                      currentSection === 0 && currentQuestion === 0
                        ? "text-gray-400 cursor-not-allowed border-gray-300"
                        : "text-gray-700 hover:text-gray-900 hover:bg-white border-gray-300"
                    }
                  `}
                  aria-label="Previous question"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  <span className="hidden sm:inline">Previous</span>
                </button>

                <div className="text-sm text-gray-500 text-center hidden md:block">
                  Section {currentSection + 1} of {sections.length}
                </div>

                <button
                  onClick={handleNext}
                  disabled={!canProceed || isSubmitting}
                  className="px-4 md:px-8 py-3 text-white rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 hover:shadow-lg disabled:cursor-not-allowed min-h-[44px]"
                  style={{
                    backgroundColor: canProceed ? primaryColor : "#9CA3AF",
                    opacity: isSubmitting ? 0.7 : 1,
                  }}
                  aria-label={
                    currentSection === sections.length - 1 &&
                    currentQuestion === currentSectionData.questions.length - 1
                      ? "See results"
                      : "Next question"
                  }
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span className="hidden sm:inline">Submitting...</span>
                    </>
                  ) : currentSection === sections.length - 1 &&
                    currentQuestion ===
                      currentSectionData.questions.length - 1 ? (
                    <>
                      <span className="hidden sm:inline">See Results</span>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </>
                  ) : (
                    <>
                      <span className="hidden sm:inline">Next Question</span>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Accessibility Help Text */}
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 text-sm p-3 rounded-lg bg-gray-100">
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <span className="text-gray-600">
                Use Tab to navigate, Space or Enter to select
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Main Component that orchestrates the flow
export default function CompleteAssessmentFlow() {
  const [currentView, setCurrentView] = useState<
    "landing" | "assessment" | "results"
  >("landing");
  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { slug } = useParams();

  // Default CyberShield fallback
  const DEFAULT_COMPANY = {
    name: "Cyber Career Paths Finder",
    logo_url: "/default-logo.png",
    branding_colors: {
      primary: "#0C1E56",
      secondary: "#9FB8CF",
    },
  };
  useEffect(() => {
    const fetchCompany = async () => {
      if (!slug) return;

      const { data, error } = await supabaseAdmin
        .from("companies")
        .select(
          "id, name, slug, logo_url, website_url, branding_colors, contact_email, contact_phone"
        )
        .eq("slug", slug)
        .single();

      if (error) {
        console.error("Error fetching company:", error.message);
        // setCompany(DEFAULT_COMPANY);
      } else {
        setCompany(data || DEFAULT_COMPANY);
      }

      setLoading(false);
    };

    fetchCompany();
  }, [slug]);

  // console.log(company);
  // useEffect(() => {
  //   // Simulate company data loading
  //   const loadCompany = async () => {
  //     await new Promise((resolve) => setTimeout(resolve, 1000));
  //     setCompany(MOCK_COMPANY);
  //     setLoading(false);
  //   };

  //   loadCompany();
  // }, []);

  if (loading) {
    return <AssessmentSkeletonLoader />;
  }

  if (!company) {
    return <CompanyNotFound companyId={slug} />;
  }

  if (currentView === "landing") {
    return (
      <AssessmentLandingPage
        company={company}
        onStartAssessment={() => setCurrentView("assessment")}
      />
    );
  }

  if (currentView === "assessment") {
    return (
      <EnhancedAssessment
        company={company}
        onComplete={() => setCurrentView("results")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Assessment Complete!
        </h1>
        <p className="text-gray-600">
          Thank you for completing the assessment.
        </p>
      </div>
    </div>
  );
}

// Your existing skeleton loader component would go here
const AssessmentSkeletonLoader = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 animate-pulse">
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 animate-pulse">
      {/* Header Skeleton */}
      <div className="relative overflow-hidden shadow-lg bg-gray-300">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-2xl bg-gray-400"></div>
              <div className="space-y-2">
                <div className="h-8 bg-gray-400 rounded w-48"></div>
                <div className="h-4 bg-gray-400 rounded w-32"></div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="h-4 bg-gray-400 rounded w-20 mb-1"></div>
              <div className="h-6 bg-gray-400 rounded w-16"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Skeleton */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Cards Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Overall Progress Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
              <div className="flex justify-between items-center mb-3">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-12"></div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="h-3 rounded-full bg-gray-300 w-2/5"></div>
              </div>
            </div>

            {/* Section Progress Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
              <div className="flex justify-between items-center mb-3">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
                <div className="h-4 bg-gray-200 rounded w-12"></div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="h-3 rounded-full bg-gray-300 w-3/4"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-20 mt-2"></div>
            </div>

            {/* Section Info Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
              <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
              <div className="h-5 bg-gray-300 rounded w-32 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-40"></div>
            </div>
          </div>

          {/* Question Card Skeleton */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8 border border-gray-200">
            {/* Question Header Skeleton */}
            <div className="p-8 border-b border-gray-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-6 bg-gray-300 rounded-full w-24"></div>
                <div className="h-6 bg-gray-200 rounded-full w-32"></div>
              </div>
              <div className="h-8 bg-gray-300 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>

            {/* Options Skeleton */}
            <div className="p-8">
              <div className="space-y-4">
                {[1, 2, 3, 4].map((option) => (
                  <div
                    key={option}
                    className="p-6 rounded-xl border-2 border-gray-200"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-5 bg-gray-200 rounded w-full mb-1"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Skeleton */}
            <div className="px-8 py-6 bg-gray-50 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="h-10 bg-gray-200 rounded w-24"></div>
                <div className="hidden md:block">
                  <div className="h-4 bg-gray-200 rounded w-40"></div>
                </div>
                <div className="h-10 bg-gray-300 rounded w-32"></div>
              </div>
            </div>
          </div>

          {/* Help Section Skeleton */}
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 p-4 rounded-lg bg-gray-100">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <div className="h-4 bg-gray-300 rounded w-48"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Skeleton */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((col) => (
                <div key={col}>
                  <div className="h-5 bg-gray-300 rounded w-24 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-32"></div>
                    <div className="h-4 bg-gray-200 rounded w-28"></div>
                    <div className="h-10 bg-gray-200 rounded w-32 mt-2"></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 mt-8 pt-8 text-center">
              <div className="h-4 bg-gray-200 rounded w-64 mx-auto"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  </div>
);
