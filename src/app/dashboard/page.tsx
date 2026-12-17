import { logout } from "@/lib/auth/actions";
import { requireUser } from "@/lib/auth/user";
import { getTranslations } from "next-intl/server";

export default async function DashboardPage() {
  const user = await requireUser();
  const t = await getTranslations("Dashboard");
  const tCommon = await getTranslations("Common");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold">{t("title")}</h1>
      <p className="text-zinc-600">{t("signedInAs")} {user.email}</p>
      <form action={logout}>
        <button className="rounded-lg bg-zinc-950 px-4 py-2 text-white" type="submit">{tCommon("logout")}</button>
      </form>
    </main>
  );
}
