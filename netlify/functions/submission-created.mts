import { sendLeadEmails } from "../../src/lib/email";
import { validateLeadFields } from "../../src/lib/lead";
import { quoteFormName } from "../../src/lib/quoteForm";

type SubmissionEvent = {
  payload?: {
    id?: string;
    form_name?: string;
    data?: Record<string, unknown>;
  };
};

// Netlify invokes this function after a form submission is verified (spam is filtered
// out first). Netlify Forms stores the lead and its photos; this only sends the emails.
export default async function handleSubmission(request: Request) {
  const { payload } = (await request.json()) as SubmissionEvent;
  if (payload?.form_name !== quoteFormName) return new Response(null, { status: 204 });
  if (typeof payload.id !== "string" || !payload.id.trim() || !payload.data) {
    throw new Error("Netlify quote submission is missing its ID or form fields.");
  }

  const fields = new FormData();
  const fileReferences: string[] = [];

  for (const [name, value] of Object.entries(payload.data)) {
    if (typeof value === "string") {
      if (/^photo_\d+$/.test(name)) {
        if (value.startsWith("http")) fileReferences.push(value);
      } else {
        fields.append(name, value);
      }
    } else if (value && typeof value === "object" && "url" in value) {
      // File fields arrive as { filename, size, type, url }.
      const url = (value as { url?: unknown }).url;
      if (typeof url === "string" && url) fileReferences.push(url);
    }
  }

  if (fields.get("company")) return new Response(null, { status: 204 });

  const result = validateLeadFields(fields);
  if (!result.ok) {
    console.warn("Invalid Netlify quote", payload.id, Object.keys(result.errors));
    return new Response(null, { status: 204 });
  }

  try {
    await sendLeadEmails({ lead: result.data, leadId: payload.id, fileReferences });
  } catch (error) {
    // The submission is already saved in Netlify Forms, so log and move on.
    console.error(`Quote ${payload.id} is saved in Netlify Forms, but email failed`, error);
  }

  return new Response(null, { status: 204 });
}
