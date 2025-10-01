import { createAdminClient } from "@/utils/supabaseAdmin";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const supabase = createAdminClient();
  const body = await req.json();

  const {
    email,
    password,
    fullName,
    phone,
    timezone,
    language,
    companyName,
    companySlug,
    website_url,
    industry,
  } = body;

  try {
    // 1️⃣ Create user in Supabase Auth
    const { data: authUser, error: authError } =
      await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (authError) {
      return NextResponse.json(
        {
          error:
            "We couldn’t create your account. " +
            (authError.message || "Please try again."),
        },
        { status: 400 }
      );
    }

    const userId = authUser.user?.id;
    if (!userId) {
      return NextResponse.json(
        { error: "Failed to create user. Please try again." },
        { status: 400 }
      );
    }

    // 2️⃣ Insert company
    const { data: company, error: companyError } = await supabase
      .from("companies")
      .insert([
        {
          name: companyName,
          slug: companySlug,
          website_url,
          industry,
          created_by: userId,
        },
      ])
      .select("id")
      .single();

    if (companyError) {
      if (companyError.code === "23505") {
        return NextResponse.json(
          {
            error: "That company slug is already taken. Please choose another.",
          },
          { status: 400 }
        );
      }
      return NextResponse.json(
        {
          error:
            "Company creation failed. " +
            (companyError.message || "Please try again."),
        },
        { status: 400 }
      );
    }

    // 3️⃣ Upsert into users table (safe against duplicates)
    const { error: userError } = await supabase.from("users").upsert(
      [
        {
          id: userId, // ✅ use the Auth user id as primary key
          company_id: company.id,
          email,
          phone,
          company_slug: companySlug, // ✅ store it
          timezone,
          language,
          full_name: fullName,
          role: "company_admin", // default for onboarding
        },
      ],
      { onConflict: "id" } // 👈 prevents duplicate key errors
    );

    if (userError) {
      if (userError.code === "23505") {
        return NextResponse.json(
          {
            error: "This email is already registered. Please log in instead.",
          },
          { status: 400 }
        );
      }
      return NextResponse.json(
        {
          error:
            "Profile creation failed. " +
            (userError.message || "Please try again."),
        },
        { status: 400 }
      );
    }

    // ✅ Success
    return NextResponse.json(
      {
        message: "Registration successful. You can now log in.",
        redirectTo: "/auth/sign-in?success=1", // 👈 send hint to client
      },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err.message || "Unexpected error occurred. Please try again.",
      },
      { status: 500 }
    );
  }
}
