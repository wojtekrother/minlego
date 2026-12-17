import type { $ZodIssue } from "zod/v4/core";

export const TRANSLATION_MARKER = "<<translate>>";

export type ValidationTranslator = (
  key: string,
  values?: Record<string, unknown>
) => string;

export function translatedValue(key: string) {
  return `${TRANSLATION_MARKER}${key}`;
}

export function createValidationIssue(
  messageKey: string,
  params: Record<string, unknown> = {}
) {
  return {
    code: "custom" as const,
    message: translatedValue(messageKey),
    params,
  };
}

function resolveTranslationValues(value: unknown, t: ValidationTranslator): unknown {
  if (typeof value === "string" && value.startsWith(TRANSLATION_MARKER)) {
    return t(value.slice(TRANSLATION_MARKER.length));
  }

  if (Array.isArray(value)) {
    return value.map((item) => resolveTranslationValues(item, t));
  }

  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, resolveTranslationValues(item, t)])
    );
  }

  return value;
}

/** Resolves marked translation keys in the issue message and its interpolation params. */
export function getValidationMessage(issue: $ZodIssue, t: ValidationTranslator): string {
  if (!issue.message.startsWith(TRANSLATION_MARKER)) return issue.message;

  const messageKey = issue.message.slice(TRANSLATION_MARKER.length);
  const params = "params" in issue ? issue.params : undefined;
  const values = resolveTranslationValues(params ?? {}, t) as Record<string, unknown>;

  return t(messageKey, values);
}
