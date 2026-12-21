"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import {
  getLeadFiles,
  getLeadUploadFiles,
  getLeadUploadMetadata,
  preferredContactOptions,
  validateLeadFields,
  validateLeadFiles
} from "@/lib/lead";
import { quoteFormName } from "@/lib/quoteForm";
import { durasealStains } from "@/data/stains";
import { currentVisit } from "@/lib/attribution";
import { trackEvent, trackQuoteSubmission } from "./Tracking";

type FormErrors = Record<string, string>;
type PreparedUpload = {
  path: string;
  token: string;
};

const projectChoices = [
  { value: "Hardwood Floor Refinishing", label: "Refinishing" },
  { value: "Hardwood Floor Installation", label: "Installation" },
  { value: "Hardwood Floor Repair", label: "Repair" },
  { value: "Stairs & Railings", label: "Stairs" },
  { value: "Custom Floor/Stain Patterns", label: "Custom" },
  { value: "Not Sure Yet", label: "Not sure" }
] as const;

const detailFields = ["email", "city", "message", "photos", "videos", "preferred_contact_method"];
const useNetlifyForms = process.env.NEXT_PUBLIC_USE_NETLIFY_FORMS === "true";

const fieldClass =
  "min-h-[3.25rem] w-full rounded-lg border border-noble-ink/10 bg-noble-mist px-4 text-base text-noble-ink outline-none transition duration-200 placeholder:text-noble-ink/40 hover:border-noble-ink/20 focus:border-noble-ink focus:bg-white";
const labelClass = "text-sm font-medium text-noble-ink";
const errorClass = "text-xs font-semibold leading-5 text-[#9f2d1c]";

export function QuoteForm({ className = "" }: { className?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const submitting = useRef(false);
  const [stain, setStain] = useState("");
  const [fromGallery, setFromGallery] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLabel, setSubmitLabel] = useState("Get my free estimate");
  const [showDetails, setShowDetails] = useState(false);
  const [tracking, setTracking] = useState({
    sourcePage: "",
    landingPage: "",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    startedAt: ""
  });

  useEffect(() => {
    const url = new URL(window.location.href);
    const slug = url.searchParams.get("stain");
    if (url.pathname === "/contact" && durasealStains.some((item) => item.slug === slug)) {
      setStain(slug || "");
      setFromGallery(true);
    }
    setTracking({
      ...currentVisit(),
      sourcePage: url.pathname,
      startedAt: String(Date.now())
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

    if (!formRef.current || submitting.current) return;

    const formData = new FormData(formRef.current);
    const fieldValidation = validateLeadFields(formData);
    const uploadFiles = getLeadUploadFiles(formData);
    const fileErrors = validateLeadFiles(uploadFiles);

    if (!fieldValidation.ok || Object.keys(fileErrors).length > 0) {
      trackEvent("quote_form_error", { stage: "validation" });
      showErrors({
        ...(!fieldValidation.ok ? fieldValidation.errors : {}),
        ...fileErrors
      });
      return;
    }

    submitting.current = true;
    setIsSubmitting(true);
    setSubmitLabel("Sending...");
    setErrors({});

    let stage = "upload";
    let accepted = false;
    try {
      const files = getLeadFiles(uploadFiles);

      if (files.length > 0) {
        setSubmitLabel("Preparing files...");
        const uploadResponse = await fetch("/api/leads/upload-urls", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            files: getLeadUploadMetadata(uploadFiles)
          })
        });
        const uploadResult = (await uploadResponse.json()) as {
          ok?: boolean;
          bucket?: string;
          uploads?: PreparedUpload[];
          uploadManifest?: string;
          errors?: FormErrors;
        };

        if (
          !uploadResponse.ok ||
          !uploadResult.ok ||
          !uploadResult.bucket ||
          !uploadResult.uploadManifest ||
          !uploadResult.uploads
        ) {
          trackEvent("quote_form_error", { stage });
          showErrors(
            uploadResult.errors || {
              form: "We could not prepare your project files. Please try again."
            }
          );
          return;
        }

        setSubmitLabel("Uploading files...");
        await uploadProjectFiles(files, uploadResult.uploads, uploadResult.bucket);
        formData.set("upload_manifest", uploadResult.uploadManifest);
      }

      formData.delete("photos");
      formData.delete("videos");
      stage = "submission";
      setSubmitLabel("Sending...");
      let redirectUrl = "/thank-you";

      if (formData.get("company")) {
        window.location.assign(redirectUrl);
        return;
      }
      if (useNetlifyForms) {
        formData.delete("started_at");
        // Keep the color in the existing message field for form exports and
        // notifications even if the host filters newly declared fields.
        formData.set("message", fieldValidation.data.message);
        const body = new URLSearchParams();
        for (const [name, value] of formData) {
          if (typeof value === "string") body.append(name, value);
        }

        const response = await fetch("/__forms.html", { method: "POST", body });
        if (!response.ok) throw new Error("Netlify could not accept the quote request.");
      } else {
        const response = await fetch("/api/leads", { method: "POST", body: formData });
        const result = (await response.json()) as {
          ok?: boolean;
          redirectUrl?: string;
          saved?: boolean;
          errors?: FormErrors;
        };

        if (!response.ok || !result.ok) {
          trackEvent("quote_form_error", { stage });
          showErrors(result.errors || { form: "Something went wrong. Please try again." });
          return;
        }

        redirectUrl = result.redirectUrl || redirectUrl;
        if (!result.saved) {
          window.location.assign(redirectUrl);
          return;
        }
      }

      accepted = true;
      await trackQuoteSubmission({
        project_type: fieldValidation.data.projectType,
        submission_status: useNetlifyForms ? "form_accepted" : "saved",
        gallery_referral: Number(fromGallery),
        has_attachments: Number(files.length > 0)
      });
      window.location.assign(redirectUrl);
    } catch {
      trackEvent("quote_form_error", { stage });
      showErrors({
        form: "We could not upload your project files or send the request. Please try again, submit without files, or call Noble Hardwoods."
      });
    } finally {
      if (!accepted) {
        submitting.current = false;
        setIsSubmitting(false);
        setSubmitLabel("Get my free estimate");
      }
    }
  }

  return (
    <form
      id="quote-request-form"
      name={quoteFormName}
      method="post"
      ref={formRef}
      onSubmit={handleSubmit}
      onChange={() => {
        if (!started.current) {
          started.current = true;
          trackEvent("quote_form_start", { gallery_referral: Number(fromGallery) });
        }
      }}
      className={`relative w-full scroll-mt-24 rounded-xl bg-white p-5 text-noble-ink sm:p-7 ${className}`}
      noValidate
    >
      {useNetlifyForms && <input type="hidden" name="form-name" value={quoteFormName} />}
      <input type="hidden" name="source_page" value={tracking.sourcePage} />
      <input type="hidden" name="landing_page" value={tracking.landingPage} />
      <input type="hidden" name="utm_source" value={tracking.utmSource} />
      <input type="hidden" name="utm_medium" value={tracking.utmMedium} />
      <input type="hidden" name="utm_campaign" value={tracking.utmCampaign} />
      <input type="hidden" name="started_at" value={tracking.startedAt} />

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

      {fromGallery && (
        <label className="mt-5 grid gap-2">
          <span className={labelClass}>Stain to discuss at your estimate</span>
          <select className={fieldClass} name="stain" value={stain} onChange={(event) => setStain(event.target.value)}>
            <option value="">No preference yet</option>
            {durasealStains.map((item) => (
              <option key={item.slug} value={item.slug}>DuraSeal {item.name}</option>
            ))}
          </select>
        </label>
      )}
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
          <div className="grid gap-4 sm:grid-cols-2">
            <UploadField
              label="Photos"
              name="photos"
              accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
              multiple
              helper="Up to 12 photos, 8 MB each."
              error={errors.photos}
            />
            <UploadField
              label="Short video"
              name="videos"
              accept="video/mp4,video/quicktime,video/webm"
              helper="One video, up to 25 MB."
              error={errors.videos}
            />
          </div>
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

async function uploadProjectFiles(
  files: File[],
  uploads: PreparedUpload[],
  bucket: string
) {
  if (files.length !== uploads.length) {
    throw new Error("Project file upload preparation did not match the selected files.");
  }

  const { createClient } = await import("@/utils/supabase/client");
  const supabase = createClient();
  const batchSize = 3;

  for (let index = 0; index < files.length; index += batchSize) {
    const fileBatch = files.slice(index, index + batchSize);
    const uploadBatch = uploads.slice(index, index + batchSize);

    await Promise.all(
      fileBatch.map(async (file, batchIndex) => {
        const upload = uploadBatch[batchIndex];
        const { error } = await supabase.storage
          .from(bucket)
          .uploadToSignedUrl(upload.path, upload.token, file, {
            contentType: file.type,
            cacheControl: "3600"
          });

        if (error) {
          throw new Error(error.message);
        }
      })
    );
  }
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
