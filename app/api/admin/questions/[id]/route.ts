import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { parseQuestionBody, writeOptions } from "../shared";

// Super admin only (enforced by middleware for /api/admin/*).
type Ctx = { params: Promise<{ id: string }> };

// PUT — save the question text, settings and answers.
export async function PUT(req: Request, { params }: Ctx) {
  const { id } = await params;
  const db = createAdminClient();
  const parsed = parseQuestionBody(await req.json().catch(() => ({})));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const q = parsed.value;

  const { data: current } = await db
    .from("assessment_questions")
    .select("id, section_id")
    .eq("id", id)
    .single();
  if (!current) return NextResponse.json({ error: "Question not found" }, { status: 404 });

  // Sections can't change here: the question_key carries the section name and
  // saved answers are grouped by it.
  const { error } = await db
    .from("assessment_questions")
    .update({
      question_text: q.question_text,
      is_multi_select: q.is_multi_select,
      is_active: q.is_active,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const optErr = await writeOptions(db, id, q.options);
  if (optErr) return NextResponse.json({ error: optErr }, { status: 500 });
  return NextResponse.json({ success: true });
}

// PATCH — quick actions: { is_active } or { move: "up" | "down" }
export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const db = createAdminClient();

  const { data: q } = await db
    .from("assessment_questions")
    .select("id, section_id, order_index")
    .eq("id", id)
    .single();
  if (!q) return NextResponse.json({ error: "Question not found" }, { status: 404 });

  if (typeof body.is_active === "boolean") {
    const { error } = await db.from("assessment_questions").update({ is_active: body.is_active }).eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
  }

  if (body.move === "up" || body.move === "down") {
    const { data: siblings } = await db
      .from("assessment_questions")
      .select("id, order_index")
      .eq("section_id", q.section_id)
      .order("order_index");
    const list = siblings || [];
    const i = list.findIndex((s: any) => s.id === id);
    const j = body.move === "up" ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= list.length) return NextResponse.json({ success: true });

    // Renumber the whole section so duplicate order values can't stick.
    [list[i], list[j]] = [list[j], list[i]];
    const results = await Promise.all(
      list.map((s: any, idx: number) =>
        db.from("assessment_questions").update({ order_index: idx + 1 }).eq("id", s.id)
      )
    );
    const failed = results.find((r: any) => r.error)?.error;
    if (failed) return NextResponse.json({ error: failed.message }, { status: 500 });
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
}

// DELETE — remove a question and its answers. Completed assessments keep
// their saved results.
export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const db = createAdminClient();
  const { error } = await db.from("assessment_questions").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
