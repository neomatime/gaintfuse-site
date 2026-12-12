import { accessChoices } from "@/content/navigation";

export const audiences = accessChoices;
export const interests = ["Multi-Strategy", "Long/Short Equities", "Fixed Income", "Commodities", "General enquiry"] as const;
export const contactMethods = ["Email", "Phone"] as const;

export type Enquiry = {
  audience: string;
  interest: string;
  message: string;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  contactMethod: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = { audience: "", interest: "", message: "", name: "", email: "", phone: "", organisation: "", contactMethod: "Email" };

/** The fields each stage asks for, in order. The review stage that follows asks for nothing new. */
export const stages = [
  { title: "About you", fields: ["audience"] },
  { title: "Your enquiry", fields: ["interest", "message"] },
  { title: "Your details", fields: ["name", "email", "phone", "organisation", "contactMethod"] },
] as const satisfies readonly { title: string; fields: readonly (keyof Enquiry)[] }[];

/** Institutions and journalists write on behalf of an organisation, so they are asked to name it. */
export const needsOrganisation = (audience: string) => audience === "institutional" || audience === "media";

// Plain checks rather than a schema library: this runs in the browser on the contact page, and a
// library would add its weight to every page's script budget.
const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const phonePattern = /^\+?[0-9 ()-]{7,20}$/;

function required(value: string, max: number, message: string) {
  const trimmed = value.trim();
  return trimmed.length >= 1 && trimmed.length <= max ? undefined : message;
}

export function validateEnquiry(values: Enquiry): EnquiryErrors {
  const email = values.email.trim();
  const phone = values.phone.trim();
  const found: EnquiryErrors = {
    audience: audiences.some((a) => a.id === values.audience) ? undefined : "Choose the option that describes you.",
    interest: (interests as readonly string[]).includes(values.interest) ? undefined : "Choose an area of interest.",
    message: required(values.message, 2000, "Enter a message (up to 2000 characters)."),
    name: required(values.name, 100, "Enter your name (up to 100 characters)."),
    email: email.length <= 254 && emailPattern.test(email) ? undefined : "Enter a valid email address.",
    phone: phone === "" ? (values.contactMethod === "Phone" ? "Enter a phone number so we can call you." : undefined) : phonePattern.test(phone) ? undefined : "Enter a valid phone number.",
    organisation:
      values.organisation.length > 120 ? "Organisation must be 120 characters or fewer." : needsOrganisation(values.audience) && !values.organisation.trim() ? "Enter your organisation." : undefined,
    contactMethod: (contactMethods as readonly string[]).includes(values.contactMethod) ? undefined : "Choose how we should contact you.",
  };
  const errors: EnquiryErrors = {};
  for (const key of Object.keys(found) as (keyof Enquiry)[]) {
    const message = found[key];
    if (message) errors[key] = message;
  }
  return errors;
}
