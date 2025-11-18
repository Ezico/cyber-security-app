import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

export async function signOut() {
  const supabase = createClientComponentClient();
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error signing out:", error);
      throw error;
    }

    // Optional: Clear any local storage or cookies
    localStorage.removeItem("supabase.auth.token");

    // Redirect to login page
    window.location.href = "/auth/sign-in";

    return { success: true };
  } catch (error) {
    console.error("Logout failed:", error);
    return { success: false, error };
  }
}
