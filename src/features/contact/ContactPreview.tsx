"use client";

import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { Select } from "@/components/ui/Select";
import { audiences, contactMethods, emptyEnquiry, interests, needsOrganisation, stages, validateEnquiry, type Enquiry, type EnquiryErrors } from "./schema";

const steps = [...stages.map((s) => s.title), "Review"];
const review = stages.length;
const subscribe = () => () => {};
const choice = "cursor-pointer border border-muted/50 px-4 py-3 transition-colors hover:border-accent has-checked:border-accent has-checked:bg-paper has-focus-visible:outline-2 has-focus-visible:outline-accent";

/** Local preview only: no request and no storage. Submitting is always intercepted. */
export function ContactPreview() {
  const [values, setValues] = useState(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);

  const set = (id: keyof Enquiry, value: string) => {
    setDone(false);
    setValues((v) => ({ ...v, [id]: value }));
  };

  /** Moves to a stage and takes focus with it, so keyboard and screen-reader users follow along. */
  const go = (next: number) => {
    setErrors({});
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  };

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (step === review) {
      setValues(emptyEnquiry);
      setDone(true);
      go(0);
      return;
    }
    const all = validateEnquiry(values);
    const found: EnquiryErrors = {};
    for (const id of stages[step].fields) if (all[id]) found[id] = all[id];
    if (Object.keys(found).length === 0) return go(step + 1);
    setErrors(found);
    requestAnimationFrame(() => summary.current?.focus());
  }

  const described = (id: keyof Enquiry) => (errors[id] ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {});
  const message = (id: keyof Enquiry) =>
    errors[id] && (
      <p id={`${id}-error`} className="mt-1 text-xs text-error">
        {errors[id]}
      </p>
    );
  const input = (id: "name" | "email" | "phone" | "organisation", label: string, max: number, required: boolean, type = "text") => (
    <div>
      <div className="field">
        <input id={`field-${id}`} type={type} placeholder=" " maxLength={max} required={required} autoComplete="off" value={values[id]} onChange={(e) => set(id, e.target.value)} {...described(id)} />
        <label htmlFor={`field-${id}`}>{label}</label>
      </div>
      {message(id)}
    </div>
  );
  const count = Object.keys(errors).length;

  const summaryRows: [string, string, number][] = [
    ["You are", audiences.find((a) => a.id === values.audience)?.label ?? "", 0],
    ["Area of interest", values.interest, 1],
    ["Message", values.message, 1],
    ["Name", values.name, 2],
    ["Email", values.email, 2],
    ["Phone", values.phone || "Not given", 2],
    ["Organisation", values.organisation || "Not given", 2],
    ["Contact me by", values.contactMethod, 2],
  ];

  return (
    <form noValidate onSubmit={submit} aria-labelledby="enquiry-heading">
      <h2 id="enquiry-heading" className="text-2xl font-light">Send an enquiry</h2>

      <ol aria-label="Progress" className="mt-4 grid grid-cols-4 gap-2">
        {steps.map((title, i) => (
          <li key={title} aria-current={i === step ? "step" : undefined} className={`border-t-2 pt-2 text-[0.6875rem] font-semibold tracking-[0.06em] uppercase ${i <= step ? "border-accent text-ink" : "border-muted/30 text-muted"}`}>
            {i + 1}
            <span className="max-sm:sr-only"> · {title}</span>
          </li>
        ))}
      </ol>

      <h3 ref={heading} tabIndex={-1} className="mt-6 text-lg outline-none">
        <span className="sr-only">Step {step + 1} of {steps.length}: </span>
        {steps[step]}
      </h3>

      {count > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="mt-3 border-l-2 border-error bg-paper px-4 py-3 text-sm">
          Please check the {count === 1 ? "highlighted field" : `${count} highlighted fields`}.
        </div>
      )}

      <div key={step} className="rise-in mt-3 min-h-[15rem]">
        {step === 0 && (
          <fieldset {...(errors.audience ? { "aria-describedby": "audience-error" } : {})}>
            <legend className="text-sm text-muted">Which best describes you?</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {audiences.map((a) => (
                <label key={a.id} className={choice}>
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <input type="radio" name="audience" value={a.id} checked={values.audience === a.id} onChange={() => set("audience", a.id)} className="accent-accent" />
                    {a.label}
                  </span>
                  <span className="mt-1 block pl-7 text-xs text-muted">{a.text}</span>
                </label>
              ))}
            </div>
            {message("audience")}
          </fieldset>
        )}

        {step === 1 && (
          <div className="grid gap-y-3">
            <div>
              <Select
                variant="line"
                id="field-interest"
                label="Area of interest"
                required
                value={values.interest}
                onChange={(interest) => set("interest", interest)}
                options={[{ value: "", label: "Choose an area" }, ...interests.map((s) => ({ value: s, label: s }))]}
                invalid={Boolean(errors.interest)}
                describedBy={errors.interest ? "interest-error" : undefined}
              />
              {message("interest")}
            </div>
            <div>
              <div className="field">
                <textarea id="field-message" placeholder=" " required rows={4} maxLength={2000} value={values.message} onChange={(e) => set("message", e.target.value)} {...described("message")} />
                <label htmlFor="field-message">Message</label>
              </div>
              {message("message")}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {input("name", "Name", 100, true)}
            {input("email", "Email address", 254, true, "email")}
            {input("phone", values.contactMethod === "Phone" ? "Phone number" : "Phone number (optional)", 20, values.contactMethod === "Phone", "tel")}
            {input("organisation", needsOrganisation(values.audience) ? "Organisation" : "Organisation (optional)", 120, needsOrganisation(values.audience))}
            <fieldset className="mt-3 sm:col-span-2">
              <legend className="text-sm text-muted">How should we contact you?</legend>
              <div className="mt-2 flex gap-3">
                {contactMethods.map((method) => (
                  <label key={method} className={`${choice} flex items-center gap-3 text-sm`}>
                    <input type="radio" name="contactMethod" value={method} checked={values.contactMethod === method} onChange={() => set("contactMethod", method)} className="accent-accent" />
                    {method}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === review && (
          <dl className="divide-y divide-divider text-sm">
            {summaryRows.map(([label, value, at]) => (
              <div key={label} className="grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)_auto] items-baseline gap-3 py-2">
                <dt className="text-muted">{label}</dt>
                <dd className="break-words whitespace-pre-line">{value}</dd>
                <dd>
                  <button type="button" onClick={() => go(at)} className="cursor-pointer text-xs font-semibold text-accent underline underline-offset-4">
                    Edit<span className="sr-only"> {label}</span>
                  </button>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[20rem] text-xs text-muted">
          <strong className="text-ink">Preview only:</strong> nothing is sent or stored. Please leave out sensitive information.
        </p>
        <div className="flex shrink-0 gap-3">
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} className="button cursor-pointer">
              <ArrowLeft aria-hidden="true" className="size-4 transform-none!" /> Back
            </button>
          )}
          <button type="submit" disabled={!hydrated} className="button button-dark cursor-pointer disabled:opacity-60">
            {step === review ? "Check enquiry" : "Continue"} <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
      <div role="status" aria-live="polite">
        {done && (
          <p className="rise-in mt-4 flex items-center gap-3 bg-paper px-4 py-3 text-sm">
            <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-accent" />
            Your entries pass validation. This is a preview, so nothing was sent or saved.
          </p>
        )}
      </div>
    </form>
  );
}
