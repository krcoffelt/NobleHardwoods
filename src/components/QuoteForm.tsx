"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import {
  getLeadUploadFiles,
  preferredContactOptions,
  validateLeadFields,
  validateLeadFiles
} from "@/lib/lead";
import { quoteFormName } from "@/lib/quoteForm";
import { trackEvent } from "./Tracking";

type FormErrors = Record<string, string>;

const projectChoices = [
  { value: "Hardwood Floor Refinishing", label: "Refinishing" },
  { value: "Hardwood Floor Installation", label: "Installation" },
  { value: "Hardwood Floor Repair", label: "Repair" },
  { value: "Stairs & Railings", label: "Stairs" },
  { value: "Custom Floor/Stain Patterns", label: "Custom" },
  { value: "Not Sure Yet", label: "Not sure" }
] as const;

const detailFields = ["email", "city", "message", "photos", "preferred_contact_method"];

// Netlify Forms only recognizes posts to a static file it scanned at deploy time.
const netlifyFormPath = "/__forms.html";

const fieldClass =
  "min-h-[3.25rem] w-full rounded-lg border border-noble-ink/10 bg-noble-mist px-4 text-base text-noble-ink outline-none transition duration-200 placeholder:text-noble-ink/40 hover:border-noble-ink/20 focus:border-noble-ink focus:bg-white";
const labelClass = "text-sm font-medium text-noble-ink";
const errorClass = "text-xs font-semibold leading-5 text-[#9f2d1c]";

export function QuoteForm({ className = "" }: { className?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLabel, setSubmitLabel] = useState("Get my free estimate");
  const [showDetails, setShowDetails] = useState(false);
  const [tracking, setTracking] = useState({
    sourcePage: "",
    utmSource: "",
    utmMedium: "",
    utmCampaign: ""
  });

  useEffect(() => {
    const url = new URL(window.location.href);
    setTracking({
      sourcePage: `${url.pathname}${url.search}`,
      utmSource: url.searchParams.get("utm_source") || "",
      utmMedium: url.searchParams.get("utm_medium") || "",
      utmCampaign: url.searchParams.get("utm_campaign") || ""
    });
  }, []);

  function showErrors(nextErrors: FormErrors) {
    setErrors(nextErrors);
    if (detailFields.some((field) => nextErrors[field])) {
      setShowDetails(true);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const fieldValidation = validateLeadFields(formData);
    const uploadFiles = getLeadUploadFiles(formData);
    const fileErrors = validateLeadFiles(uploadFiles);

    if (!fieldValidation.ok || Object.keys(fileErrors).length > 0) {
      showErrors({
        ...(!fieldValidation.ok ? fieldValidation.errors : {}),
        ...fileErrors
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitLabel("Sending...");
    setErrors({});

    try {
      const photos = uploadFiles.photos;
      formData.delete("photos");
      formData.set("form-name", quoteFormName);

      let response: Response;

      if (photos.length > 0) {
        // Netlify Forms takes one file per field, so photos go in photo_1..photo_4.
        setSubmitLabel("Uploading photos...");
        photos.forEach((photo, index) => formData.append(`photo_${index + 1}`, photo));
        response = await fetch(netlifyFormPath, { method: "POST", body: formData });
      } else {
        const body = new URLSearchParams();
        for (const [name, value] of formData) {
          if (typeof value === "string") body.append(name, value);
        }
        response = await fetch(netlifyFormPath, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString()
        });
      }

      if (!response.ok) throw new Error("Netlify could not accept the quote request.");

      trackEvent("lead_form_submit_success", {
        project_type: String(formData.get("project_type") || "Not Sure Yet"),
        city: String(formData.get("city") || "")
      });
      window.location.assign("/thank-you");
    } catch {
      showErrors({
        form: "We could not send your request. Please try again, send it without photos, or call Noble Hardwoods."
      });
    } finally {
      setIsSubmitting(false);
      setSubmitLabel("Get my free estimate");
    }
  }

  return (
    <form
      id="quote-request-form"
      name={quoteFormName}
      method="post"
      ref={formRef}
      onSubmit={handleSubmit}
      className={`relative w-full rounded-xl bg-white p-5 text-noble-ink sm:p-7 ${className}`}
      noValidate
    >
      <input type="hidden" name="form-name" value={quoteFormName} />
      <input type="hidden" name="source_page" value={tracking.sourcePage} />
      <input type="hidden" name="utm_source" value={tracking.utmSource} />
      <input type="hidden" name="utm_medium" value={tracking.utmMedium} />
      <input type="hidden" name="utm_campaign" value={tracking.utmCampaign} />

      <div className="absolute -left-[9999px] top-auto size-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {errors.form ? (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-[#9f2d1c]/25 bg-[#fff7f5] px-4 py-3 text-sm font-semibold leading-6 text-[#9f2d1c]"
        >
          {errors.form}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.first_name} autoComplete="name" />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          inputMode="tel"
          error={errors.phone}
          autoComplete="tel"
        />
      </div>

      <fieldset className="mt-5">
        <legend className={labelClass}>
          What do you need? <span className="font-normal text-noble-muted">Optional</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {projectChoices.map((choice) => (
            <label key={choice.value} className="relative">
              <input type="radio" name="project_type" value={choice.value} className="peer absolute opacity-0" />
              <span className="inline-flex min-h-10 cursor-pointer items-center rounded-full border border-noble-ink/10 bg-noble-mist px-4 text-sm font-medium transition peer-checked:border-noble-night peer-checked:bg-noble-night peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-noble-ink">
                {choice.label}
              </span>
            </label>
          ))}
        </div>
        <ErrorText message={errors.project_type} />
      </fieldset>

      <div className="mt-5 rounded-lg border border-noble-ink/10">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-noble-ink"
          aria-expanded={showDetails}
          aria-controls="quote-form-details"
          onClick={() => setShowDetails((value) => !value)}
        >
          Add email, city, notes or photos <span className="font-normal text-noble-muted">(optional)</span>
          <span className={`ml-auto text-xl font-light leading-none transition ${showDetails ? "rotate-45" : ""}`} aria-hidden="true">
            +
          </span>
        </button>
        <div id="quote-form-details" className={`${showDetails ? "grid" : "hidden"} gap-4 border-t border-noble-ink/10 p-4`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" />
            <Field label="City" name="city" error={errors.city} autoComplete="address-level2" />
          </div>
          <label className="grid gap-2">
            <span className={labelClass}>Notes</span>
            <textarea
              name="message"
              rows={3}
              maxLength={2000}
              placeholder="Rooms, rough square footage, condition, timing"
              className={`${fieldClass} py-3`}
              aria-invalid={Boolean(errors.message)}
            />
            <ErrorText message={errors.message} />
          </label>
          <fieldset>
            <legend className={labelClass}>Best way to reach you</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {preferredContactOptions.map((option) => (
                <label key={option} className="relative">
                  <input
                    type="radio"
                    name="preferred_contact_method"
                    value={option}
                    defaultChecked={option === "Phone"}
                    className="peer absolute opacity-0"
                  />
                  <span className="inline-flex min-h-10 cursor-pointer items-center rounded-full border border-noble-ink/10 bg-noble-mist px-4 text-sm font-medium transition peer-checked:border-noble-night peer-checked:bg-noble-night peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-noble-ink">
                    {option}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <UploadField
            label="Photos"
            name="photos"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            multiple
            helper="Up to 4 photos, 7.5 MB total."
            error={errors.photos}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full bg-noble-tiger px-6 text-base font-semibold text-noble-ink transition duration-200 hover:bg-noble-tiger-light disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? submitLabel : "Get my free estimate"}
      </button>
      <p className="mt-3 text-center text-[0.8rem] leading-5 text-noble-muted">
        No email or photos needed. We&rsquo;ll call or text to set up your estimate.
      </p>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  inputMode?: "tel" | "email" | "text";
  error?: string;
  autoComplete?: string;
};

function Field({ label, name, type = "text", inputMode, error, autoComplete }: FieldProps) {
  return (
    <label className="grid gap-2">
      <span className={labelClass}>{label}</span>
      <input
        name={name}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        className={fieldClass}
        aria-invalid={Boolean(error)}
      />
      <ErrorText message={error} />
    </label>
  );
}

type UploadFieldProps = {
  label: string;
  name: string;
  accept: string;
  multiple?: boolean;
  helper: string;
  error?: string;
};

function UploadField({ label, name, accept, multiple, helper, error }: UploadFieldProps) {
  return (
    <label className="grid gap-2">
      <span className={labelClass}>{label}</span>
      <input
        name={name}
        type="file"
        accept={accept}
        multiple={multiple}
        className="w-full cursor-pointer rounded-lg border border-dashed border-noble-ink/20 bg-noble-mist px-3 py-3 text-xs text-noble-muted file:mr-3 file:rounded-full file:border-0 file:bg-white file:px-3.5 file:py-2 file:text-sm file:font-medium file:text-noble-ink"
        aria-invalid={Boolean(error)}
      />
      <span className="text-xs leading-5 text-noble-muted">{helper}</span>
      <ErrorText message={error} />
    </label>
  );
}

function ErrorText({ message }: { message?: string }): ReactNode {
  if (!message) return null;

  return <span className={errorClass}>{message}</span>;
}
