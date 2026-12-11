"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { Select } from "@/components/ui/Select";
import { enquirySubjects, validateEnquiry, type Enquiry, type EnquiryErrors } from "./schema";

const empty: Enquiry = { name: "", email: "", organisation: "", subject: "", message: "" };
const fields: { id: keyof Enquiry; label: string; type?: string; max: number; optional?: boolean }[] = [
  { id: "name", label: "Name", max: 100 },
  { id: "email", label: "Email address", type: "email", max: 254 },
  { id: "organisation", label: "Organisation (optional)", max: 120, optional: true },
];
const subscribe = () => () => {};

/** Local preview only: no request, no storage, and no `name` attributes, so nothing can ever be submitted. */
export function ContactPreview() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [done, setDone] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);

  const set = (id: keyof Enquiry, value: string) => {
    setDone(false);
    setValues((v) => ({ ...v, [id]: value }));
  };

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = validateEnquiry(values);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setDone(false);
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setValues(empty);
    setDone(true);
  }

  const described = (id: keyof Enquiry) => (errors[id] ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {});
  const message = (id: keyof Enquiry) =>
    errors[id] && (
      <p id={`${id}-error`} className="mt-1 text-xs text-error">
        {errors[id]}
      </p>
    );
  const count = Object.keys(errors).length;

  return (
    <form noValidate onSubmit={submit} aria-labelledby="enquiry-heading">
      <h2 id="enquiry-heading" className="text-2xl font-light">Send an enquiry</h2>

      {count > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="mt-4 border-l-2 border-error bg-paper px-4 py-3 text-sm">
          Please check the {count === 1 ? "highlighted field" : `${count} highlighted fields`}.
        </div>
      )}

      <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.id}>
            <div className="field">
              <input id={`field-${field.id}`} type={field.type ?? "text"} placeholder=" " maxLength={field.max} required={!field.optional} autoComplete="off" value={values[field.id]} onChange={(e) => set(field.id, e.target.value)} {...described(field.id)} />
              <label htmlFor={`field-${field.id}`}>{field.label}</label>
            </div>
            {message(field.id)}
          </div>
        ))}
        <div>
          <Select
            variant="line"
            id="field-subject"
            label="Subject"
            required
            value={values.subject}
            onChange={(subject) => set("subject", subject)}
            options={[{ value: "", label: "Choose a subject" }, ...enquirySubjects.map((s) => ({ value: s, label: s }))]}
            invalid={Boolean(errors.subject)}
            describedBy={errors.subject ? "subject-error" : undefined}
          />
          {message("subject")}
        </div>
        <div className="sm:col-span-2">
          <div className="field">
            <textarea id="field-message" placeholder=" " required rows={3} maxLength={2000} value={values.message} onChange={(e) => set("message", e.target.value)} {...described("message")} />
            <label htmlFor="field-message">Message</label>
          </div>
          {message("message")}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[20rem] text-xs text-muted">
          <strong className="text-ink">Preview only:</strong> nothing is sent or stored. Please leave out sensitive information.
        </p>
        <button type="submit" disabled={!hydrated} className="button button-dark shrink-0 cursor-pointer disabled:opacity-60">
          Check enquiry <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
      <div role="status" aria-live="polite">
        {done && (
          <p className="rise-in mt-4 flex items-center gap-3 bg-paper px-4 py-3 text-sm">
            <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-ember-deep" />
            Your entries pass validation. This is a preview, so nothing was sent or saved.
          </p>
        )}
      </div>
    </form>
  );
}
