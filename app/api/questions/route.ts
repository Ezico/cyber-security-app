import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabaseAdmin";
import { loadQuestionBank } from "@/utils/questionBank";

// Public: the active assessment questions (read-only). Edits happen through
// the super-admin API.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sections = await loadQuestionBank(createAdminClient());
    return NextResponse.json({ sections });
  } catch (e: any) {
    console.error("Question bank load failed:", e);
    return NextResponse.json({ error: "Couldn't load the assessment questions" }, { status: 500 });
  }
}
