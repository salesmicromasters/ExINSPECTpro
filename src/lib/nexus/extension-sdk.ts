/**
 * NexusFM AI — Configurable Asset Type Extension SDK (DEC-002)
 *
 * Allows onboarding new equipment categories (coffee machines, water dispensers,
 * EV chargers, transformers, specialist lab assets) via data-driven schemas
 * in `asset_type_definitions.attribute_schema` with ZERO core code changes.
 */

import type { AssetAttributeFieldDef } from "./types";

export interface ValidationIssue {
  field: string;
  message: string;
}

export interface AttributeValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

export function validateAssetAttributes(
  fields: AssetAttributeFieldDef[],
  attributes: Record<string, unknown>
): AttributeValidationResult {
  const issues: ValidationIssue[] = [];

  for (const field of fields) {
    const value = attributes[field.key];
    const isEmpty = value === undefined || value === null || value === "";

    if (field.required && isEmpty) {
      issues.push({ field: field.key, message: `'${field.label}' is required.` });
      continue;
    }

    if (isEmpty) continue;

    switch (field.type) {
      case "string":
        if (typeof value !== "string") {
          issues.push({ field: field.key, message: `'${field.label}' must be text.` });
        }
        break;
      case "number":
        if (typeof value !== "number" || !Number.isFinite(value)) {
          issues.push({ field: field.key, message: `'${field.label}' must be a finite number.` });
        }
        break;
      case "boolean":
        if (typeof value !== "boolean") {
          issues.push({ field: field.key, message: `'${field.label}' must be true or false.` });
        }
        break;
      case "date":
        if (typeof value !== "string" || Number.isNaN(Date.parse(value))) {
          issues.push({ field: field.key, message: `'${field.label}' must be a valid ISO date string.` });
        }
        break;
      case "enum":
        if (
          typeof value !== "string" ||
          (Array.isArray(field.options) && !field.options.includes(value))
        ) {
          issues.push({
            field: field.key,
            message: `'${field.label}' must be one of: ${(field.options ?? []).join(", ")}.`,
          });
        }
        break;
    }
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}
