// The assessment's questions live in the database (sections ->
// assessment_questions -> assessment_question_options). This module is the
// one place that knows the shape, loads it, and scores answers.

export type BankOption = {
  value: string;
  label: string;
  technical: number;
  nonTechnical: number;
};

export type BankQuestion = {
  id: string; // question_key, e.g. "personality_1" (answers are keyed by this)
  question: string;
  options: BankOption[];
  multiSelect?: boolean;
};

export type BankSection = {
  key: string; // e.g. "personality"
  title: string;
  description: string;
  questions: BankQuestion[];
};

export type Answers = Record<string, string | string[]>;

/** Server-side: active sections/questions/options in display order. */
export async function loadQuestionBank(db: any): Promise<BankSection[]> {
  const { data, error } = await db
    .from("sections")
    .select(
      `key, title, description, order_index, is_active,
       assessment_questions (
         question_key, question_text, is_multi_select, order_index, is_active,
         assessment_question_options (option_value, option_text, technical_score, non_technical_score, order_index, is_active)
       )`
    )
    .eq("is_active", true)
    .order("order_index");
  if (error) throw error;

  const byOrder = (a: any, b: any) => (a.order_index ?? 0) - (b.order_index ?? 0);
  return (data || [])
    .map((s: any) => ({
      key: s.key,
      title: s.title,
      description: s.description || "",
      questions: (s.assessment_questions || [])
        .filter((q: any) => q.is_active !== false)
        .sort(byOrder)
        .map((q: any) => ({
          id: q.question_key,
          question: q.question_text,
          multiSelect: !!q.is_multi_select,
          options: (q.assessment_question_options || [])
            .filter((o: any) => o.is_active !== false)
            .sort(byOrder)
            .map((o: any) => ({
              value: o.option_value,
              label: o.option_text,
              technical: o.technical_score ?? 0,
              nonTechnical: o.non_technical_score ?? 0,
            })),
        }))
        .filter((q: BankQuestion) => q.options.length > 0),
    }))
    .filter((s: BankSection) => s.questions.length > 0);
}

/** Browser-side: fetch the active bank from the public API route. */
export async function fetchQuestionBank(): Promise<BankSection[]> {
  const res = await fetch("/api/questions", { cache: "no-store" });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(j.error || "Couldn't load the assessment questions");
  return j.sections || [];
}

export const TECHNICAL_ROLE = "SOC Analyst";
export const NON_TECHNICAL_ROLE = "GRC Specialist";

/**
 * Sum the technical / non-technical points of every chosen option.
 * Higher total picks the track (ties go non-technical, as before);
 * the match score is the higher total.
 */
export function scoreAnswers(sections: BankSection[], answers: Answers) {
  let technicalScore = 0;
  let nonTechnicalScore = 0;
  for (const s of sections) {
    for (const q of s.questions) {
      const a = answers[q.id];
      const chosen = Array.isArray(a) ? a : a ? [a] : [];
      for (const o of q.options) {
        if (chosen.includes(o.value)) {
          technicalScore += o.technical;
          nonTechnicalScore += o.nonTechnical;
        }
      }
    }
  }
  const roleCategory: "technical" | "non-technical" =
    technicalScore > nonTechnicalScore ? "technical" : "non-technical";
  return {
    roleCategory,
    recommendedRole: roleCategory === "technical" ? TECHNICAL_ROLE : NON_TECHNICAL_ROLE,
    matchScore: Math.max(technicalScore, nonTechnicalScore),
    technicalScore,
    nonTechnicalScore,
  };
}

/**
 * Split answers into the three saved groups. Sections keyed "personality" and
 * "skills" map to their own column; every other section goes to experience.
 */
export function splitResponses(sections: BankSection[], answers: Answers) {
  const out = {
    personality_responses: {} as Answers,
    skills_responses: {} as Answers,
    experience_responses: {} as Answers,
  };
  for (const s of sections) {
    const bucket =
      s.key === "personality"
        ? out.personality_responses
        : s.key === "skills"
        ? out.skills_responses
        : out.experience_responses;
    for (const q of s.questions) if (q.id in answers) bucket[q.id] = answers[q.id];
  }
  return out;
}
