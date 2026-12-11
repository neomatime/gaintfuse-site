export const enquirySubjects = ["General enquiry", "Institutional investment", "Wealth and retail", "Media"] as const;

export type Enquiry = { name: string; email: string; organisation: string; subject: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

// Plain checks rather than a schema library: this runs in the browser on the contact page, and a
// library would add its weight to every page's script budget.
const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

function required(value: string, max: number, message: string) {
  const trimmed = value.trim();
  return trimmed.length >= 1 && trimmed.length <= max ? undefined : message;
}

export function validateEnquiry(values: Enquiry): EnquiryErrors {
  const email = values.email.trim();
  const found: EnquiryErrors = {
    name: required(values.name, 100, "Enter your name (up to 100 characters)."),
    email: email.length <= 254 && emailPattern.test(email) ? undefined : "Enter a valid email address.",
    organisation: values.organisation.length <= 120 ? undefined : "Organisation must be 120 characters or fewer.",
    subject: (enquirySubjects as readonly string[]).includes(values.subject) ? undefined : "Choose a subject.",
    message: required(values.message, 2000, "Enter a message (up to 2000 characters)."),
  };
  const errors: EnquiryErrors = {};
  for (const key of Object.keys(found) as (keyof Enquiry)[]) {
    const message = found[key];
    if (message) errors[key] = message;
  }
  return errors;
}
