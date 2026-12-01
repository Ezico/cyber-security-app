// Close / reopen / permanently delete a company. Shared by the company's own
// Account tab (/api/company/[slug]) and the super-admin editor
// (/api/admin/companies/[id]). Callers must already have checked access and
// pass a service-role client.
import { stripe } from "@/utils/stripe";
import type { createAdminClient } from "@/utils/supabaseAdmin";

type Db = ReturnType<typeof createAdminClient>;
type Result = { ok: true } | { ok: false; status: number; error: string };

const LIVE = ["active", "trialing", "past_due"];

/** Close (portal offline, plan stops renewing, data kept) or reopen. */
export async function setCompanyClosed(
  db: Db,
  companyId: string,
  close: boolean,
  reason?: string | null
): Promise<Result> {
  const { data: company } = await db
    .from("companies")
    .select("stripe_subscription_id, subscription_status")
    .eq("id", companyId)
    .single();

  const subId = company?.stripe_subscription_id;
  if (subId && LIVE.includes((company?.subscription_status || "").toLowerCase())) {
    try {
      // Don't cut off time already paid for; just stop/resume renewal.
      await stripe.subscriptions.update(subId, { cancel_at_period_end: close });
    } catch (e: any) {
      console.error("Stripe update failed:", e?.message);
      return {
        ok: false,
        status: 502,
        error: "Couldn't update the subscription with Stripe. Please try again.",
      };
    }
  }

  const { error } = await db
    .from("companies")
    .update(
      close
        ? {
            closed_at: new Date().toISOString(),
            closed_reason: reason ? String(reason).slice(0, 500) : null,
          }
        : { closed_at: null, closed_reason: null }
    )
    .eq("id", companyId);

  if (error) return { ok: false, status: 500, error: error.message };
  return { ok: true };
}

/**
 * Permanently erase a company: cancels Stripe billing, then deletes its
 * assessments, submissions, member logins, logo files and the company row.
 * Stops before deleting anything if Stripe can't be cancelled.
 */
export async function deleteCompanyCompletely(
  db: Db,
  company: { id: string; slug: string }
): Promise<Result & { memberIds?: string[] }> {
  const { data: row } = await db
    .from("companies")
    .select("stripe_subscription_id, subscription_status")
    .eq("id", company.id)
    .single();

  // 1. Stop billing immediately.
  const subId = row?.stripe_subscription_id;
  if (
    subId &&
    !["canceled", "incomplete_expired"].includes((row?.subscription_status || "").toLowerCase())
  ) {
    try {
      await stripe.subscriptions.cancel(subId);
    } catch (e: any) {
      if (e?.code !== "resource_missing") {
        console.error("Stripe cancel failed:", e?.message);
        return {
          ok: false,
          status: 502,
          error: "Couldn't cancel the subscription with Stripe. Nothing was deleted.",
        };
      }
    }
  }

  // 2. Member logins (never super admins).
  const { data: members } = await db
    .from("users")
    .select("id, role")
    .eq("company_id", company.id);
  const memberIds = (members || [])
    .filter((m: any) => m.role !== "super_admin")
    .map((m: any) => m.id);

  // 3. Student data and member profiles.
  const steps: [string, PromiseLike<{ error: any }>][] = [
    ["assessments", db.from("assessments").delete().eq("company_id", company.id)],
    [
      "assessment_submissions",
      db.from("assessment_submissions").delete().eq("company_id", company.id),
    ],
  ];
  if (memberIds.length) steps.push(["users", db.from("users").delete().in("id", memberIds)]);
  for (const [name, op] of steps) {
    const { error } = await op;
    if (error) {
      console.error(`Delete ${name} failed:`, error);
      return { ok: false, status: 500, error: `Deleting ${name} failed: ${error.message}` };
    }
  }

  // 4. Logo files (current id-based folder and the older slug-based one).
  for (const folder of [company.id, company.slug]) {
    const { data: files } = await db.storage.from("company-logos").list(folder, { limit: 1000 });
    if (files?.length) {
      await db.storage.from("company-logos").remove(files.map((f: any) => `${folder}/${f.name}`));
    }
  }

  // 5. The company row.
  const { error: companyError } = await db.from("companies").delete().eq("id", company.id);
  if (companyError) return { ok: false, status: 500, error: companyError.message };

  // 6. Auth accounts last, once nothing references them.
  for (const id of memberIds) {
    const { error } = await db.auth.admin.deleteUser(id);
    if (error) console.error("Auth user delete failed:", id, error.message);
  }

  return { ok: true, memberIds };
}
