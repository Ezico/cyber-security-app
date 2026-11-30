import { NextResponse, type NextRequest } from "next/server";
import { requireCompanyAdmin } from "@/utils/requireCompanyAdmin";

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

// POST /api/upload-logo  (form-data: file, slug)
// Uploads the logo AND saves its URL on the company, so a refresh keeps it.
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const slug = formData.get("slug");

    if (!(file instanceof File) || typeof slug !== "string" || !slug) {
      return NextResponse.json(
        { error: "Missing file or slug" },
        { status: 400 }
      );
    }

    const auth = await requireCompanyAdmin(req, slug);
    if (!auth.ok) return auth.response;

    const ext = ALLOWED[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Logo must be a PNG, JPG, WebP or SVG image" },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Logo must be 2 MB or smaller" },
        { status: 400 }
      );
    }

    // Path is built from the verified company id, not from user input.
    const filePath = `${auth.company.id}/logo-${Date.now()}.${ext}`;
    const { error: uploadError } = await auth.db.storage
      .from("company-logos")
      .upload(filePath, file, { contentType: file.type, upsert: true });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const {
      data: { publicUrl },
    } = auth.db.storage.from("company-logos").getPublicUrl(filePath);

    const { error: saveError } = await auth.db
      .from("companies")
      .update({ logo_url: publicUrl })
      .eq("id", auth.company.id);

    if (saveError) {
      return NextResponse.json({ error: saveError.message }, { status: 500 });
    }

    return NextResponse.json({ url: publicUrl });
  } catch (err: any) {
    console.error("Logo upload failed:", err);
    return NextResponse.json(
      { error: err?.message || "Upload failed" },
      { status: 500 }
    );
  }
}
