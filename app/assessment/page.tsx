"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/lib/supabase";
import CallUsButton from "@/components/CallUsButton";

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

export default function AssessmentWithDB() {
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  // useEffect(() => {
  //   const fetchSectionsWithQuestions = async () => {
  //     const { data: sectionsData, error } = await supabase
  //       .from("sections")
  //       .select(
  //         "id, title, description, questions(id, question_text, type, options)"
  //       )
  //       .order("title");
  //     if (error) {
  //       console.error("Error fetching sections:", error);
  //       return;
  //     }

  //     setSections(sectionsData as Section[]);
  //     console.log(sectionsData);
  //   };

  //   fetchSectionsWithQuestions();
  // }, []);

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
      const { data, error } = await supabase
        .from("assessments")
        .insert(assessmentData)
        .select();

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

      const insertedId = data[0].id;
      router.push(`/matching?id=${insertedId}`);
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
