import { Bricolage_Grotesque } from "next/font/google";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { DEFAULT_BRAND, type Brand } from "@/components/dashboard/brand-shared";
import { createAdminClient } from "@/utils/supabaseAdmin";
import "@/styles/dashboard.css";

// Friendly display font for headings and numbers in the company dashboard.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-dash-display",
  display: "swap",
});

// Loaded on the server so the page arrives already in the company's colours
// (no flash of the default colour while the browser fetches it).
async function loadBrand(slug: string): Promise<Brand> {
  // closed_at only exists after the company_closure migration; fall back
  // to the base columns if it isn't there yet.
  const db = createAdminClient();
  const base = "name, slug, logo_url, branding_colors";
  let { data, error } = await db
    .from("companies")
    .select(`${base}, closed_at`)
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    ({ data } = await db.from("companies").select(base).eq("slug", slug).maybeSingle());
  }
  if (!data) return { ...DEFAULT_BRAND, slug };
  return {
    name: data.name,
    slug: data.slug,
    logoUrl: data.logo_url,
    primary: data.branding_colors?.primary || DEFAULT_BRAND.primary,
    secondary: data.branding_colors?.secondary || DEFAULT_BRAND.secondary,
    closedAt: (data as any).closed_at ?? null,
  };
}

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const brand = await loadBrand(id);
  return (
    <div className={display.variable}>
      <DashboardShell brand={brand}>{children}</DashboardShell>
    </div>
  );
}
