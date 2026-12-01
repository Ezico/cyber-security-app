// Shared validation and option writing for the question bank admin API.

export const QUESTION_SELECT =
  "id, question_key, section_id, question_text, is_multi_select, is_active, order_index, " +
  "assessment_question_options (id, option_text, option_value, technical_score, non_technical_score, order_index, is_active)";

export type OptionInput = {
  option_text: string;
  option_value?: string;
  technical_score: number;
  non_technical_score: number;
};

export type QuestionInput = {
  section_id: string;
  question_text: string;
  is_multi_select: boolean;
  is_active: boolean;
  options: OptionInput[];
};

const MAX_POINTS = 10;

function slug(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 40) || "option"
  );
}

export function parseQuestionBody(
  body: any
): { ok: true; value: QuestionInput } | { ok: false; error: string } {
  const question_text = String(body?.question_text ?? "").trim();
  if (!question_text) return { ok: false, error: "Write the question first" };
  if (typeof body?.section_id !== "string" || !body.section_id)
    return { ok: false, error: "Pick a section" };

  const raw: any[] = Array.isArray(body?.options) ? body.options : [];
  const options: OptionInput[] = [];
  for (const o of raw) {
    const text = String(o?.option_text ?? "").trim();
    if (!text) continue;
    const tech = Number(o?.technical_score ?? 0);
    const non = Number(o?.non_technical_score ?? 0);
    for (const v of [tech, non]) {
      if (!Number.isInteger(v) || v < 0 || v > MAX_POINTS)
        return { ok: false, error: `Points must be whole numbers from 0 to ${MAX_POINTS}` };
    }
    options.push({
      option_text: text,
      option_value: typeof o?.option_value === "string" && o.option_value ? o.option_value : undefined,
      technical_score: tech,
      non_technical_score: non,
    });
  }
  if (options.length < 2) return { ok: false, error: "Add at least two answers" };

  return {
    ok: true,
    value: {
      section_id: body.section_id,
      question_text,
      is_multi_select: !!body?.is_multi_select,
      is_active: body?.is_active !== false,
      options,
    },
  };
}

/**
 * Replace a question's options. Existing answers keep their option_value
 * (saved assessments refer to it); new answers get a unique one from the text.
 * Returns an error message, or null on success.
 */
export async function writeOptions(db: any, questionId: string, options: OptionInput[]) {
  const used = new Set<string>();
  const rows = options.map((o, i) => {
    let value = o.option_value || slug(o.option_text);
    if (used.has(value)) {
      let n = 2;
      while (used.has(`${value}_${n}`)) n++;
      value = `${value}_${n}`;
    }
    used.add(value);
    return {
      question_id: questionId,
      option_text: o.option_text,
      option_value: value,
      technical_score: o.technical_score,
      non_technical_score: o.non_technical_score,
      order_index: i + 1,
      is_active: true,
    };
  });

  const { error: delErr } = await db.from("assessment_question_options").delete().eq("question_id", questionId);
  if (delErr) return delErr.message as string;
  const { error: insErr } = await db.from("assessment_question_options").insert(rows);
  if (insErr) return insErr.message as string;
  return null;
}
