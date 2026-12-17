"use server";

import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { LoginFormSchema } from "@/schemas/user/forms.schema";
import { getValidationMessage } from "@/schemas/validators/validation-message";

type LoginField = "email" | "password";
export type LoginState = {
  fieldErrors: Partial<Record<LoginField, string[]>>;
  formErrors: string[];
} | undefined;

export async function login(
  _previousState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const t = await getTranslations();
  const tLogin = await getTranslations("LoginForm");
  const parsed = LoginFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const translateValidation = (key: string, values?: Record<string, unknown>) =>
      t(key as never, values as never);
    const fieldErrors: Partial<Record<LoginField, string[]>> = {};
    const formErrors: string[] = [];

    for (const issue of parsed.error.issues) {
      const message = getValidationMessage(issue, translateValidation);
      const field = issue.path[0];
      if (field === "email" || field === "password") {
        (fieldErrors[field] ??= []).push(message);
      } else {
        formErrors.push(message);
      }
    }

    return {
      fieldErrors,
      formErrors: formErrors.length > 0 ? formErrors : parsed.error.issues.length === 0 ? [tLogin("missingCredentials")] : [],
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) return { fieldErrors: {}, formErrors: [tLogin("invalidCredentials")] };
  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
