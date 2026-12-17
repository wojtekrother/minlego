import { z } from "zod";
import { AuthUserSchema } from "./auth-user.schema";
import { ProfileSchema } from "./profile.schema";
import { PasswordField } from "../validators/password-field";
import { StringField } from "../validators/string-field";
import { createValidationIssue, translatedValue } from "../validators/validation-message";

export const LoginFormSchema = AuthUserSchema.pick({ email: true }).extend({
  email: z.string().trim().superRefine((value, ctx) => {
    if (!z.email().safeParse(value).success) {
      ctx.addIssue(createValidationIssue("Validation.invalidEmail", {
        field: translatedValue("Validation.fields.email"),
      }));
    }
  }),
  password: PasswordField("Validation.fields.password", { min: 1,capitalRequired: true, digitsRequired: true }),
});

/** Formularz profilu bazuje na kolumnach tabeli profiles. */
export const ProfileFormSchema = ProfileSchema.pick({ first_name: true, last_name: true }).extend({
  first_name: StringField("Validation.fields.firstName", { min: 1, max: 80 }),
  last_name: StringField("Validation.fields.lastName", { min: 1, max: 80 }),
});

export type LoginFormValues = z.infer<typeof LoginFormSchema>;
export type ProfileFormValues = z.infer<typeof ProfileFormSchema>;
