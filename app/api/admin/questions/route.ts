import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")

    let query = supabase
      .from("assessment_questions")
      .select(`
        *,
        assessment_question_options (*)
      `)
      .order("order_index")

    if (type) {
      query = query.eq("question_type", type)
    }

    const { data, error } = await query

    if (error) {
      console.error("Error fetching questions:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { question_text, question_type, category, subcategory, weight, is_required, options } = body

    // Insert question
    const { data: questionData, error: questionError } = await supabase
      .from("assessment_questions")
      .insert({
        question_text,
        question_type,
        category,
        subcategory,
        weight: weight || 1.0,
        is_required: is_required !== false,
      })
      .select()
      .single()

    if (questionError) {
      console.error("Error creating question:", questionError)
      return NextResponse.json({ error: questionError.message }, { status: 500 })
    }

    // Insert options if provided
    if (options && options.length > 0) {
      const optionsToInsert = options.map((option: any, index: number) => ({
        question_id: questionData.id,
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

    // Fetch the complete question with options
    const { data: completeQuestion, error: fetchError } = await supabase
      .from("assessment_questions")
      .select(`
        *,
        assessment_question_options (*)
      `)
      .eq("id", questionData.id)
      .single()

    if (fetchError) {
      console.error("Error fetching complete question:", fetchError)
      return NextResponse.json({ error: fetchError.message }, { status: 500 })
    }

    return NextResponse.json(completeQuestion, { status: 201 })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
