import { logout } from "@/lib/auth/actions";
import { requireUser } from "@/lib/auth/user";

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold">Panel użytkownika</h1>
      <p className="text-zinc-600">Zalogowano jako {user.email}</p>
      <form action={logout}>
        <button className="rounded-lg bg-zinc-950 px-4 py-2 text-white" type="submit">Wyloguj</button>
      </form>
    </main>
  );
}
