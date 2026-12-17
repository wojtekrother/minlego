import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import en from "./messages/en.json";
import pl from "./messages/pl.json";
import { localeCookieName, type Locale } from "./config";

export default getRequestConfig(async () => {
  const requestedLocale = (await cookies()).get(localeCookieName)?.value;
  const locale: Locale = requestedLocale === "en" ? "en" : "pl";

  return {
    locale,
    messages: locale === "en" ? en : pl,
  };
});
