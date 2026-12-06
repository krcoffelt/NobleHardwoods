import { createHash } from "node:crypto";
import { validateLeadFields } from "../../src/lib/lead";
import { verifyLeadUploadManifest, type PendingLeadUpload } from "../../src/lib/leadUploadManifest";
import { quoteFormName } from "../../src/lib/quoteForm";
import { saveQuoteLead } from "../../src/lib/saveQuoteLead";

type SubmissionEvent = {
  payload?: {
    id?: string;
    form_name?: string;
    data?: Record<string, unknown>;
  };
};

// This event function is invoked by Netlify after a form submission is verified.
// The event filename provides the Netlify submission ID for deduplication.
export default async function handleSubmission(request: Request) {
  const { payload } = (await request.json()) as SubmissionEvent;
  if (payload?.form_name !== quoteFormName) return new Response(null, { status: 204 });
  if (typeof payload.id !== "string" || !payload.id.trim() || !payload.data) {
    throw new Error("Netlify quote submission is missing its ID or form fields.");
  }

  const fields = new FormData();
  for (const [name, value] of Object.entries(payload.data)) {
    if (typeof value === "string") fields.append(name, value);
  }

  if (fields.get("company")) return new Response(null, { status: 204 });

  const result = validateLeadFields(fields);
  if (!result.ok) {
    console.warn("Invalid Netlify quote", payload.id, Object.keys(result.errors));
    return new Response(null, { status: 204 });
  }

  let pendingUploads: PendingLeadUpload[] = [];
  const token = fields.get("upload_manifest");
  if (typeof token === "string" && token) {
    const manifest = verifyLeadUploadManifest(token);
    if (manifest.ok) {
      pendingUploads = manifest.uploads;
    } else {
      console.warn("Netlify quote upload authorization failed", payload.id, manifest.error);
    }
  }

  const hash = createHash("sha256").update(`netlify:quote:${payload.id}`).digest("hex");
  const id = [
    hash.slice(0, 8),
    hash.slice(8, 12),
    hash.slice(12, 16),
    hash.slice(16, 20),
    hash.slice(20, 32)
  ].join("-");

  await saveQuoteLead({ id, lead: result.data, pendingUploads });
  return new Response(null, { status: 204 });
}
