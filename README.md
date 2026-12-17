# Mingleo

Aplikacja Next.js z logowaniem i sesjami użytkowników obsługiwanymi przez Supabase.

## Uruchomienie lokalne

1. Zainstaluj zależności: `npm install`.
2. Utwórz plik `.env.local` w katalogu głównym i ustaw:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://twoj-projekt.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=twoj-klucz-publishable
   ```

   W starszych projektach Supabase możesz użyć `NEXT_PUBLIC_SUPABASE_ANON_KEY` zamiast klucza publishable. Nie używaj klucza `service_role` w aplikacji.

3. Uruchom serwer: `npm run dev`.

Strona `/` przekierowuje do `/dashboard`. Logowanie jest dostępne pod `/login`, a panel pod `/dashboard`.

## Konfiguracja produkcyjna

Ustaw `NEXT_PUBLIC_SUPABASE_URL` i `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` w zmiennych środowiskowych hostingu przed budowaniem aplikacji. Lokalny plik `.env.production` jest ignorowany przez Git i nie zastępuje konfiguracji hostingu.
