# Quote measurement

## Collection

The root layout loads GA4 stream `G-SMJ9LNP4RZ` unless the public measurement ID overrides it. If `NEXT_PUBLIC_GTM_ID` is set, that container must configure the Google tag and forward the events below. Use one delivery path. Verify history-based page changes in the stream after any tag settings change.

| Event | Trigger | Interpretation |
| --- | --- | --- |
| `quote_cta_click` | Contact link, gallery link or estimate anchor | Intent. Break down by `placement` and `page_path`. |
| `phone_click`, `email_click` | Telephone or email link | Intent. These do not establish a completed call or message. |
| `quote_form_start` | First field change in a mounted form | One start per form visit. Do not add automatic form events to this count. |
| `quote_form_error` | Validation, upload or submission issue | Diagnose with `stage`. |
| `generate_lead` | Accepted Netlify request or confirmed direct API save | Primary submission event. Replaces `lead_form_submit_success` at release. |
| `lead_thank_you_view` | Thank-you page visit, including refresh | Diagnostic only. Do not count as another lead. |

## Property checks

1. Verify the web stream ID and confirm events in Realtime or DebugView. Check a direct entry and an internal navigation for duplicate page views.
2. Use only `generate_lead` as the quote submission key event. Check for existing rules that create lead events from thank-you visits or automatic form events before enabling imports into advertising platforms.
3. For reporting, review event-scoped dimensions for `placement`, `submission_status`, `project_type`, `gallery_referral`, `has_attachments`, `stage`, `landing_page` and `page_path`. Never use form text or contact information as dimensions.

## Weekly reconciliation

The tab keeps its first landing path and campaign for up to 30 minutes of inactivity. The form page is stored in `source_page`, the landing path in lead notes and the selected gallery stain in the message. The estimator receives these details in the internal email. If storage is unavailable, only the current page can be captured.

Compare accepted Netlify forms (`form_accepted`) to Supabase records and notification status. Netlify validates and saves asynchronously. A direct API event (`saved`) follows the insert. A saved lead can still have a failed notification. Review delivery failures before requesting another submission.

Exclude staff tests and spam. Merge repeat inquiries about the same job and confirm scope, location and contactability before counting a qualified project. Record booked estimates separately. Leave unconfirmed sources unknown. Compare matching 28-day periods with consistent tracking.

## Regression checks

Run `node --experimental-strip-types --test tests/attribution.test.mjs`, `npm run lint` and `npm run build`. For the Netlify build set `NEXT_PUBLIC_USE_NETLIFY_FORMS=true`. Exercise both forms with and without a photo using isolated destinations. Verify rejection, retry, duplicate clicks, a blocked tag, a changed gallery selection and a thank-you refresh.
