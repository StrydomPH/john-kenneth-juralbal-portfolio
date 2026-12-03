"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    redirect(
      `/admin/login?error=${encodeURIComponent("Enter an email and password")}`,
    );
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  // Same message either way (unknown email vs. wrong password) — not
  // confirming which part was wrong to anyone probing this form.
  if (error) {
    redirect(
      `/admin/login?error=${encodeURIComponent("Incorrect email or password")}`,
    );
  }

  redirect("/admin");
}
