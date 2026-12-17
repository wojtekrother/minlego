import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/** Weryfikuje użytkownika po stronie serwera przez Supabase Auth. */
export async function getCurrentUser() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  return error ? null : data.user;
}

/** Wersja ochronna dla stron wymagających zalogowania. */
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
