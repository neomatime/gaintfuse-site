import * as z from "zod/mini";

export const enquirySubjects = ["General enquiry", "Institutional investment", "Wealth and retail", "Media"] as const;

const text = (message: string, max: number) => z.string().check(z.trim(), z.minLength(1, message), z.maxLength(max, message));

const schema = z.object({
  name: text("Enter your name (up to 100 characters).", 100),
  email: z.string().check(z.trim(), z.maxLength(254, "Enter a valid email address."), z.regex(z.regexes.email, "Enter a valid email address.")),
  organisation: z.string().check(z.maxLength(120, "Organisation must be 120 characters or fewer.")),
  subject: z.enum(enquirySubjects, "Choose a subject."),
  message: text("Enter a message (up to 2000 characters).", 2000),
});

export type Enquiry = { name: string; email: string; organisation: string; subject: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export function validateEnquiry(values: Enquiry): EnquiryErrors {
  const result = schema.safeParse(values);
  if (result.success) return {};
  const errors: EnquiryErrors = {};
  for (const issue of result.error.issues) {
    errors[issue.path[0] as keyof Enquiry] ??= issue.message;
  }
  return errors;
}
