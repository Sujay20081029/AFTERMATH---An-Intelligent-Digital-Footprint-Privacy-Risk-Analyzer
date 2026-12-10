import type { PrivacyFinding } from "../types/task";

export function validateFinding(value: Partial<PrivacyFinding>): boolean {
  return Boolean(value.title?.trim() && value.description?.trim() && value.source?.trim());
}
