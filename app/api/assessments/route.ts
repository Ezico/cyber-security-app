import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Single-instance Supabase server client
const supabase = /* @__PURE__ */ createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
})

export async function GET() {
  const { data, error } = await supabase.from("assessments").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("Supabase error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}
