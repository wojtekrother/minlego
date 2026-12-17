import { z } from "zod";
import { AuthUserSchema } from "./auth-user.schema";
import { ProfileSchema } from "./profile.schema";

/** Aplikacyjny użytkownik złożony z Supabase Auth i opcjonalnego profilu. */
export const UserSchema = AuthUserSchema.extend({
  profile: ProfileSchema.nullable(),
});

export type AppUser = z.infer<typeof UserSchema>;
