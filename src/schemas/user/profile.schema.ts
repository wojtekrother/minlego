import { z } from "zod";
import { StringField } from "../validators/string-field";

/** Oczekiwany rekord z tabeli public.profiles. */
export const ProfileSchema = z.object({
  id: z.uuid(),
  role: z.string().min(1),
  first_name: StringField("Validation.fields.firstName", { max: 80 }).nullable(),
  last_name: StringField("Validation.fields.lastName", { max: 80 }).nullable(),
});

export type Profile = z.infer<typeof ProfileSchema>;
