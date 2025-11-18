// utils/billing.ts
import { createAdminClient } from "@/utils/supabaseAdmin";
export async function fetchCompanySubscription(slug: string) {
  const supabase = createAdminClient();

  // Pull subscription info from your companies table
  const { data: company, error } = await supabase
    .from("companies")
    .select(
      `
        id,
        subscription_status,
        subscription_plan,
        stripe_subscription_id,
        stripe_customer_id,
        next_bill
      `
    )
    .eq("slug", slug)
    .single();

  if (error || !company) {
    console.error("Error fetching subscription:", error);
    return null;
  }

  return company;
}
