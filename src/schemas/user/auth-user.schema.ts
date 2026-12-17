import { z } from "zod";

/** Pola Supabase Auth potrzebne w modelu aplikacji. */
export const AuthUserSchema = z.object({
  id: z.uuid(),
  email: z.string().email().nullable().optional(),
  phone: z.string().nullable(),
  created_at: z.string().datetime(),
});

export type AuthUser = z.infer<typeof AuthUserSchema>;
