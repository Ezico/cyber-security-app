import { createAdminClient } from "@/utils/supabaseAdmin";
import { NextResponse } from "next/server";

// ✅ GET company by ID
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("companies")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error) {
    console.error("Error fetching company:", error);
    return NextResponse.json({ error: "Company not found" }, { status: 404 });
  }

  return NextResponse.json(data);
}

// ✅ PATCH (update company OR perform action)
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const supabase = createAdminClient();
  const body = await req.json();

  // check if it's an action request
  if (body.action) {
    let newStatus: string | null = null;

    switch (body.action) {
      case "suspend":
        newStatus = "suspended";
        break;
      case "reactivate":
        newStatus = "active";
        break;
      case "delete":
        // soft delete recommended
        newStatus = "deleted";
        break;
      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("companies")
      .update({ subscription_status: newStatus })
      .eq("id", params.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating status:", error);
      return NextResponse.json(
        { error: "Failed to update company status" },
        { status: 400 }
      );
    }

    return NextResponse.json(data);
  }

  // 🔒 Regular field updates
  delete body.id;
  delete body.slug;
  delete body.name;

  const { data, error } = await supabase
    .from("companies")
    .update({
      subscription_plan: body.subscription_plan,
      subscription_status: body.subscription_status,
      trial_ends_at: body.trial_ends_at || null,
      remaining_seats: body.remaining_seats,
      website_url: body.website_url,
      industry: body.industry,
      contact_email: body.contact_email,
    })
    .eq("id", params.id)
    .select()
    .single();

  if (error) {
    console.error("Error updating company:", error);
    return NextResponse.json(
      { error: "Failed to update company" },
      { status: 400 }
    );
  }

  return NextResponse.json(data);
}
