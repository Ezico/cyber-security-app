import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
})

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { data, error } = await supabase
      .from("assessment_questions")
      .select(`
        *,
        assessment_question_options (*)
      `)
      .eq("id", params.id)
      .single()

    if (error) {
      console.error("Error fetching question:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (!data) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { question_text, question_type, category, subcategory, weight, is_required, options } = body

    // Update question
    const { data: questionData, error: questionError } = await supabase
      .from("assessment_questions")
      .update({
        question_text,
        question_type,
        category,
        subcategory,
        weight: weight || 1.0,
        is_required: is_required !== false,
      })
      .eq("id", params.id)
      .select()
      .single()

    if (questionError) {
      console.error("Error updating question:", questionError)
      return NextResponse.json({ error: questionError.message }, { status: 500 })
    }

    // Delete existing options
    const { error: deleteError } = await supabase
      .from("assessment_question_options")
      .delete()
      .eq("question_id", params.id)

    if (deleteError) {
      console.error("Error deleting options:", deleteError)
      return NextResponse.json({ error: deleteError.message }, { status: 500 })
    }

    // Insert new options if provided
    if (options && options.length > 0) {
      const optionsToInsert = options.map((option: any, index: number) => ({
        question_id: params.id,
        option_text: option.option_text,
        option_value: option.option_value,
        technical_score: option.technical_score || 0,
        non_technical_score: option.non_technical_score || 0,
        role_scores: option.role_scores || {},
        order_index: index,
      }))

      const { error: optionsError } = await supabase.from("assessment_question_options").insert(optionsToInsert)

      if (optionsError) {
        console.error("Error creating options:", optionsError)
        return NextResponse.json({ error: optionsError.message }, { status: 500 })
      }
    }

    // Fetch the complete updated question with options
    const { data: completeQuestion, error: fetchError } = await supabase
      .from("assessment_questions")
      .select(`
        *,
        assessment_question_options (*)
      `)
      .eq("id", params.id)
      .single()

    if (fetchError) {
      console.error("Error fetching complete question:", fetchError)
      return NextResponse.json({ error: fetchError.message }, { status: 500 })
    }

    return NextResponse.json(completeQuestion)
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { error } = await supabase.from("assessment_questions").delete().eq("id", params.id)

    if (error) {
      console.error("Error deleting question:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ message: "Question deleted successfully" })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
