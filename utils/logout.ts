import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export async function signOut(redirectTo = "/auth/sign-in") {
  const supabase = createClientComponentClient();
  try {
    // Clear the HttpOnly session cookies the middleware checks. Without this
    // the user still passes the /dashboard and /admin checks after "signing out".
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });

    const { error } = await supabase.auth.signOut();
    if (error) console.error("Error signing out:", error);

    localStorage.removeItem("supabase.auth.token");
    window.location.href = redirectTo;
    return { success: true };
  } catch (error) {
    console.error("Logout failed:", error);
    return { success: false, error };
  }
}
