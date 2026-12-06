import { NextRequest, NextResponse } from "next/server";
import { validateLeadFields } from "@/lib/lead";
import {
  verifyLeadUploadManifest,
  type PendingLeadUpload
} from "@/lib/leadUploadManifest";
import { saveQuoteLead } from "@/lib/saveQuoteLead";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let formData: FormData;

  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { form: "Could not read the form submission." } },
      { status: 400 }
    );
  }

  const honeypot = getText(formData, "company");
  const startedAt = Number(getText(formData, "started_at"));

  if (honeypot || (startedAt && Date.now() - startedAt < 1000)) {
    return NextResponse.json({ ok: true, redirectUrl: "/thank-you" });
  }

  const fieldValidation = validateLeadFields(formData);
  const uploadManifestToken = getText(formData, "upload_manifest");
  const uploadManifest = uploadManifestToken
    ? verifyLeadUploadManifest(uploadManifestToken)
    : { ok: true as const, uploads: [] as PendingLeadUpload[] };

  if (!fieldValidation.ok || !uploadManifest.ok) {
    return NextResponse.json(
      {
        ok: false,
        errors: {
          ...(!fieldValidation.ok ? fieldValidation.errors : {}),
          ...(!uploadManifest.ok ? { form: uploadManifest.error } : {})
        }
      },
      { status: 400 }
    );
  }

  const lead = fieldValidation.data;
  const sourcePage = lead.sourcePage || request.headers.get("referer") || "";

  try {
    await saveQuoteLead({
      lead: { ...lead, sourcePage },
      pendingUploads: uploadManifest.uploads
    });

    return NextResponse.json({ ok: true, redirectUrl: "/thank-you" });
  } catch (error) {
    console.error("Lead submission failed", error);

    return NextResponse.json(
      {
        ok: false,
        errors: {
          form: "We could not send your quote request. Please call Noble Hardwoods or try again."
        }
      },
      { status: 500 }
    );
  }
}

function getText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}
