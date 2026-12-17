import { z } from "zod";
import { createValidationIssue, translatedValue } from "./validation-message";
import type { StringFieldLimits } from "./string-field";

export type PasswordFieldOptions = StringFieldLimits & {
  digitsRequired?: boolean;
  capitalRequired?: boolean;
};

export function PasswordField(
  fieldKey: string,
  { min, max, digitsRequired = false, capitalRequired = false }: PasswordFieldOptions = {}
) {
  if (min !== undefined && min <= 0) {
    throw new RangeError("PasswordField min must be greater than 0.");
  }

  if (min !== undefined && max !== undefined && min > max) {
    throw new RangeError("PasswordField min cannot be greater than max.");
  }

  const field = translatedValue(fieldKey);

  return z.string().superRefine((value, ctx) => {
    if (value.length === 0 && min === 1) {
      ctx.addIssue(createValidationIssue("Validation.required", { field }));
      return;
    }

    if (min !== undefined && value.length < min) {
      ctx.addIssue(createValidationIssue("Validation.min", { field, min }));
    }

    if (max !== undefined && value.length > max) {
      ctx.addIssue(createValidationIssue("Validation.max", { field, max }));
    }

    if (digitsRequired && !/\d/.test(value)) {
      ctx.addIssue(createValidationIssue("Validation.digitRequired", { field }));
    }

    if (capitalRequired && !/\p{Lu}/u.test(value)) {
      ctx.addIssue(createValidationIssue("Validation.capitalRequired", { field }));
    }
  });
}
