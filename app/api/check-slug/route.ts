import { createServerSupabase } from "@/utils/supabaseServer";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ available: false });
  }

  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from("companies")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();

  // Slug not found → available
  if (!data) {
    return NextResponse.json({ available: true });
  }

  return NextResponse.json({ available: false });
}
