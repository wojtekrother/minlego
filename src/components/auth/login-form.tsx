"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { login } from "@/lib/auth/actions";

export function LoginForm() {
  const t = useTranslations("LoginForm");
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <form action={action} className="mt-6 space-y-4" noValidate>
      <label className="block text-sm font-medium text-zinc-800">
        {t("email")}
        <input name="email" type="email" autoComplete="email" aria-invalid={Boolean(state?.fieldErrors.email?.length)} aria-describedby={state?.fieldErrors.email?.length ? "email-errors" : undefined} className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2" />
        {state?.fieldErrors.email && <ul id="email-errors" className="mt-1 space-y-1 text-sm text-red-600" role="alert">{state.fieldErrors.email.map((error, index) => <li key={index}>{error}</li>)}</ul>}
      </label>
      <label className="block text-sm font-medium text-zinc-800">
        {t("password")}
        <input name="password" type="password" autoComplete="current-password" aria-invalid={Boolean(state?.fieldErrors.password?.length)} aria-describedby={state?.fieldErrors.password?.length ? "password-errors" : undefined} className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2" />
        {state?.fieldErrors.password && <ul id="password-errors" className="mt-1 space-y-1 text-sm text-red-600" role="alert">{state.fieldErrors.password.map((error, index) => <li key={index}>{error}</li>)}</ul>}
      </label>
      {state?.formErrors.map((error, index) => <p key={index} className="text-sm text-red-600" role="alert">{error}</p>)}
      <button disabled={pending} className="w-full rounded-lg bg-zinc-950 px-4 py-2 font-medium text-white disabled:opacity-50" type="submit">
        {pending ? t("pending") : t("submit")}
      </button>
    </form>
  );
}
