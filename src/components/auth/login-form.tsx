"use client";

import { useActionState } from "react";
import { login } from "@/lib/auth/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block text-sm font-medium text-zinc-800">
        E-mail
        <input name="email" type="email" required autoComplete="email" className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2" />
      </label>
      <label className="block text-sm font-medium text-zinc-800">
        Hasło
        <input name="password" type="password" required autoComplete="current-password" className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2" />
      </label>
      {state?.error && <p className="text-sm text-red-600" role="alert">{state.error}</p>}
      <button disabled={pending} className="w-full rounded-lg bg-zinc-950 px-4 py-2 font-medium text-white disabled:opacity-50" type="submit">
        {pending ? "Logowanie…" : "Zaloguj się"}
      </button>
    </form>
  );
}
