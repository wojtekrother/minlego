import Link from "next/link";
import { getTranslations, getLocale } from "next-intl/server";
import { getCurrentUser } from "@/lib/auth/user";
import { logout } from "@/lib/auth/actions";
import { setLocale } from "@/i18n/actions";

function displayName(name: string) {
  if (name.length <= 20) return name;
  const [first = "", ...rest] = name.trim().split(/\s+/);
  const last = rest.join(" ");
  return `${first.slice(0, 7)}... ${last.slice(0, 7)}...`;
}

export async function SiteHeader() {
  const [user, locale, t, tCommon] = await Promise.all([
    getCurrentUser(),
    getLocale(),
    getTranslations("Header"),
    getTranslations("Common"),
  ]);
  const name = user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email || tCommon("user");
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part: string) => part[0]).join("").toUpperCase();

  return (
    <header className="w-full border-b border-zinc-200 bg-white px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <Link href="/dashboard" className="text-xl font-bold text-zinc-950">Mingleo</Link>
        {user ? (
          <div className="flex items-center gap-3">
            {user.user_metadata?.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.user_metadata.avatar_url} alt="" className="h-10 w-10 rounded-full object-cover" />
            ) : <span className="grid h-10 w-10 place-items-center rounded-full bg-zinc-200 font-semibold">{initials}</span>}
            <span className="text-sm font-medium text-zinc-800">{displayName(name)}</span>
          </div>
        ) : <Link className="rounded-lg bg-zinc-950 px-4 py-2 text-sm text-white" href="/login">{tCommon("login")}</Link>}
      </div>
      <nav className="mt-4 flex gap-4 text-sm text-zinc-600">
        {user ? <><Link href="/dashboard">{t("dashboard")}</Link><form action={logout}><button type="submit">{tCommon("logout")}</button></form></> : <Link href="/login">{t("login")}</Link>}
        <form action={setLocale}>
          <input type="hidden" name="locale" value={locale === "pl" ? "en" : "pl"} />
          <button type="submit" aria-label={`${tCommon("language")}: ${locale === "pl" ? "English" : "Polski"}`}>
            {locale.toUpperCase()}
          </button>
        </form>
      </nav>
    </header>
  );
}
