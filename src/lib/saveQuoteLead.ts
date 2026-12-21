import { sendLeadEmails } from "./email";
import type { LeadInput } from "./lead";
import type { PendingLeadUpload } from "./leadUploadManifest";
import {
  createSupabaseAdminClient,
  ensureLeadUploadBucket,
  getLeadUploadBucket
} from "./supabaseAdmin";

type QuoteLead = {
  id?: string;
  lead: LeadInput;
  pendingUploads: PendingLeadUpload[];
};

export async function saveQuoteLead({ id, lead, pendingUploads }: QuoteLead) {
  const supabase = createSupabaseAdminClient();
  const bucket = getLeadUploadBucket();

  // The direct API can ask the visitor to retry. A verified Netlify submission
  // has already been accepted, so save its contact details before linking files.
  if (!id && pendingUploads.length > 0) {
    await ensureLeadUploadBucket(supabase);
    await verifyPendingFiles(supabase, bucket, pendingUploads);
  }

  const { data: insertedLead, error: leadError } = await supabase
    .from("leads")
    .insert({
      ...(id ? { id } : {}),
      first_name: lead.firstName,
      last_name: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      city: lead.city,
      project_type: lead.projectType,
      project_size: lead.projectSize,
      work_options: lead.workOptions,
      message: lead.message,
      preferred_contact_method: lead.preferredContactMethod,
      source_page: lead.sourcePage,
      ...(lead.landingPage && { notes: `Landing page: ${lead.landingPage}` }),
      utm_source: lead.utmSource,
      utm_medium: lead.utmMedium,
      utm_campaign: lead.utmCampaign,
      status: "New"
    })
    .select("id")
    .single();

  // Netlify may deliver the same verified submission more than once.
  if (id && leadError?.code === "23505") return;

  if (leadError || !insertedLead?.id) {
    throw new Error(leadError?.message || "Lead insert failed.");
  }

  const leadId = String(insertedLead.id);
  const fileReferences: string[] = [];

  try {
    if (pendingUploads.length > 0) {
      if (id) await verifyPendingFiles(supabase, bucket, pendingUploads);

      const uploadedFiles = await Promise.all(
        pendingUploads.map(async (upload) => {
          const filename = upload.pendingPath.split("/").at(-1);

          if (!filename) {
            throw new Error("A project file path was invalid.");
          }

          const objectPath = `leads/${leadId}/${filename}`;
          const { error: moveError } = await supabase.storage
            .from(bucket)
            .move(upload.pendingPath, objectPath);

          if (moveError) {
            throw new Error(moveError.message);
          }

          const { data: signedFile, error: signedFileError } = await supabase.storage
            .from(bucket)
            .createSignedUrl(objectPath, 7 * 24 * 60 * 60, {
              download: upload.name
            });

          if (signedFileError || !signedFile?.signedUrl) {
            throw new Error(
              signedFileError?.message || "Could not create a project file link."
            );
          }

          return {
            reference: signedFile.signedUrl,
            row: {
              lead_id: leadId,
              file_url: `${bucket}/${objectPath}`,
              file_type: upload.type,
              uploaded_at: new Date().toISOString()
            }
          };
        })
      );
      const leadFileRows = uploadedFiles.map((file) => file.row);

      const { error: fileInsertError } = await supabase
        .from("lead_files")
        .insert(leadFileRows);

      if (fileInsertError) {
        throw new Error(fileInsertError.message);
      }

      fileReferences.push(...uploadedFiles.map((file) => file.reference));
    }
  } catch (fileError) {
    console.error(`Lead ${leadId} was saved, but file processing failed`, fileError);
  }

  try {
    const emailResult = await sendLeadEmails({
      lead,
      leadId,
      fileReferences
    });

    const { error: notificationUpdateError } = await supabase
      .from("leads")
      .update({
        notification_status: "Sent",
        customer_email_id: emailResult.customerEmailId,
        internal_email_id: emailResult.internalEmailId,
        notification_error: null
      })
      .eq("id", leadId);

    if (notificationUpdateError) {
      console.error(
        `Lead ${leadId} emails sent, but notification status was not recorded`,
        notificationUpdateError
      );
    }
  } catch (emailError) {
    console.error(`Lead ${leadId} was saved, but email notification failed`, emailError);

    const notificationError =
      emailError instanceof Error ? emailError.message : "Unknown email notification error.";

    const { error: notificationUpdateError } = await supabase
      .from("leads")
      .update({
        notification_status: "Failed",
        notification_error: notificationError.slice(0, 2000)
      })
      .eq("id", leadId);

    if (notificationUpdateError) {
      console.error(
        `Lead ${leadId} notification failure was not recorded`,
        notificationUpdateError
      );
    }
  }
}

async function verifyPendingFiles(
  supabase: ReturnType<typeof createSupabaseAdminClient>,
  bucket: string,
  pendingUploads: PendingLeadUpload[]
) {
  await Promise.all(
    pendingUploads.map(async (upload) => {
      const { data, error } = await supabase.storage.from(bucket).info(upload.pendingPath);

      if (
        error ||
        !data ||
        data.size !== upload.size ||
        data.contentType !== upload.type
      ) {
        throw new Error(error?.message || "A project file did not finish uploading correctly.");
      }
    })
  );
}
