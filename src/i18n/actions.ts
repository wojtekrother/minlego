"use server";

import { cookies } from "next/headers";
import { localeCookieName, locales } from "./config";

export async function setLocale(formData: FormData) {
  const locale = formData.get("locale");
  if (typeof locale !== "string" || !locales.includes(locale as (typeof locales)[number])) return;

  (await cookies()).set(localeCookieName, locale, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
