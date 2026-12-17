import { z } from "zod";
import { createValidationIssue, translatedValue } from "./validation-message";

export type StringFieldLimits = {
  min?: number;
  max?: number;
};

/** Trims the value and stores a translation key and its interpolation data in the Zod issue. */
export function StringField(fieldKey: string, { min, max }: StringFieldLimits = {}) {
  if (min !== undefined && min <= 0) {
    throw new RangeError("StringField min must be greater than 0.");
  }

  if (min !== undefined && max !== undefined && min > max) {
    throw new RangeError("StringField min cannot be greater than max.");
  }

  const field = translatedValue(fieldKey);

  return z.string().trim().superRefine((value, ctx) => {
    if (min !== undefined && value.length < min) {
      ctx.addIssue(createValidationIssue(
        `Validation.${min === 1 ? "required" : "min"}`,
        { field, ...(min === 1 ? {} : { min }) }
      ));
      return;
    }

    if (max !== undefined && value.length > max) {
      ctx.addIssue(createValidationIssue("Validation.max", { field, max }));
    }
  });
}
