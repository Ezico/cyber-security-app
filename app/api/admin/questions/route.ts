import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { parseQuestionBody, writeOptions, QUESTION_SELECT } from "./shared";

// Super admin only (enforced by middleware for /api/admin/*).
export const dynamic = "force-dynamic";

// GET — every section with all its questions and options (inactive included),
// in display order.
export async function GET() {
  const db = createAdminClient();
  const { data, error } = await db
    .from("sections")
    .select(`id, key, title, description, order_index, assessment_questions (${QUESTION_SELECT})`)
    .order("order_index");
  if (error) {
    console.error("Error loading question bank:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const byOrder = (a: any, b: any) => (a.order_index ?? 0) - (b.order_index ?? 0);
  const sections = (data || []).map((s: any) => ({
    ...s,
    assessment_questions: undefined,
    questions: (s.assessment_questions || []).sort(byOrder).map((q: any) => ({
      ...q,
      options: (q.assessment_question_options || []).sort(byOrder),
      assessment_question_options: undefined,
    })),
  }));
  return NextResponse.json({ sections });
}

// POST — create a question at the end of its section.
export async function POST(req: Request) {
  const db = createAdminClient();
  const parsed = parseQuestionBody(await req.json().catch(() => ({})));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const q = parsed.value;

  const { data: section } = await db
    .from("sections")
    .select("id, key")
    .eq("id", q.section_id)
    .single();
  if (!section) return NextResponse.json({ error: "Section not found" }, { status: 400 });

  const { data: existing } = await db
    .from("assessment_questions")
    .select("question_key, order_index")
    .eq("section_id", section.id);

  // Answers are stored under question_key, so it must be unique and never reused.
  const { data: allKeys } = await db
    .from("assessment_questions")
    .select("question_key")
    .like("question_key", `${section.key}_%`);
  const taken = new Set((allKeys || []).map((r: any) => r.question_key));
  let n = (existing || []).length + 1;
  while (taken.has(`${section.key}_${n}`)) n++;

  const nextOrder = Math.max(0, ...(existing || []).map((r: any) => r.order_index ?? 0)) + 1;
  // question_type has a DB check limited to these three; other sections are
  // scored and saved with "experience" (see splitResponses).
  const type = ["personality", "skills", "experience"].includes(section.key) ? section.key : "experience";

  const { data: created, error } = await db
    .from("assessment_questions")
    .insert({
      question_key: `${section.key}_${n}`,
      section_id: section.id,
      question_text: q.question_text,
      question_type: type,
      category: type,
      is_multi_select: q.is_multi_select,
      is_active: q.is_active,
      is_required: true,
      order_index: nextOrder,
    })
    .select("id")
    .single();
  if (error || !created) {
    console.error("Error creating question:", error);
    return NextResponse.json({ error: error?.message || "Couldn't create the question" }, { status: 500 });
  }

  const optErr = await writeOptions(db, created.id, q.options);
  if (optErr) {
    await db.from("assessment_questions").delete().eq("id", created.id);
    return NextResponse.json({ error: optErr }, { status: 500 });
  }
  return NextResponse.json({ id: created.id }, { status: 201 });
}
