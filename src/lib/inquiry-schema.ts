import { z } from "zod";
import type { Dictionary } from "@/i18n/types";

export const SERVICE_SCOPE_VALUES = [
  "turnkey-epc",
  "pile-works",
  "substructure",
  "module-installation",
  "civil-works",
  "equipment-rental",
  "emergency-om",
] as const;

export type ServiceScopeValue = (typeof SERVICE_SCOPE_VALUES)[number];

export function createInquirySchema(messages?: Dictionary["contact"]["validation"]) {
  return z.object({
    fullName: z
      .string()
      .trim()
      .min(2, messages?.fullNameMin ?? "Full name is required (min 2 characters).")
      .max(120),
    company: z
      .string()
      .trim()
      .min(2, messages?.companyMin ?? "Company or organization is required.")
      .max(140),
    email: z
      .string()
      .trim()
      .email(messages?.emailInvalid ?? "Enter a valid corporate email address.")
      .max(180),
    phone: z
      .string()
      .trim()
      .min(6, messages?.phoneMin ?? "Enter a valid contact phone number.")
      .max(40),
    serviceScope: z.enum(SERVICE_SCOPE_VALUES, {
      message: messages?.serviceRequired ?? "Select a service scope.",
    }),
    capacityMwp: z.string().trim().max(40).optional().default(""),
    location: z.string().trim().max(120).optional().default(""),
    message: z
      .string()
      .trim()
      .min(10, messages?.messageMin ?? "Provide at least 10 characters describing your project.")
      .max(3000),
    locale: z.enum(["fa", "en"]).optional().default("fa"),
  });
}

export const inquiryApiSchema = createInquirySchema();

export type InquiryPayload = z.infer<typeof inquiryApiSchema>;

export interface InquiryApiResponse {
  ok: true;
  referenceId: string;
  receivedAt: string;
  serviceScope: ServiceScopeValue;
  message: string;
}
