# Admin letters

Open `/admin` or `/admin/letters` and log in with the existing admin password. Letters are available from the shared admin navigation alongside reviews and invitations. This feature does not change the public landing page.

Paste the body into **Paste your letter**. Pasting a complete letter into an empty or fully selected editor also detects a `Subject:` line, `Date:` line, `Ref:` line, `Dear …` greeting, recipient block and common closing. The importer preserves ambiguous content rather than guessing. Review the detected fields before sending. It formats supplied wording and does not write or rewrite content with AI.

The actual generated PDF updates after editing pauses. Preview pages are rendered locally with PDF.js. Download the PDF or an editable Word letter. Word fills the supplied VKR template; PDF reproduces the template graphics and uses embedded Arial-compatible Arimo. Long PDFs repeat the header/footer and keep the signature block together. PDF character support is bounded by the embedded font; unsupported characters produce an error and can still be exported to Word.

## Email

Configure these server variables:

- `RESEND_API_KEY`: existing Resend key.
- `LETTER_FROM_EMAIL`: a sender on a Resend-verified domain; falls back to `CONTACT_FROM_EMAIL`.
- `LETTER_REPLY_TO_EMAIL`: optional reply address; falls back to `CONTACT_TO_EMAIL`.

Enter one recipient and an optional email note. **Review email** shows the destination and filename; **Send PDF email** sends the current letter as a PDF attachment. Provider acceptance is reported separately from inbox delivery. A retry uses the same provider idempotency key until letter/delivery fields change. The tool does not store a delivery history.

## WhatsApp

**Share PDF on WhatsApp** uses the operating system's file share menu when supported; choose WhatsApp and the recipient there. If file sharing is unavailable, the tool downloads the PDF and provides a link to open WhatsApp. Attach the downloaded file manually in that conversation. A `wa.me` link cannot attach a local file automatically; there is no WhatsApp Business API integration or background sending.

## Privacy and operations

Pages and APIs require the existing signed admin session. Generation/send APIs use bounded JSON input, same-origin checks and per-process throttling. Private documents are generated in memory and are not published or stored. Drafts clear when the page reloads or is left. Email transmits the letter to Resend and the chosen recipient only after the send action; the share action hands the PDF to the user's chosen device application.

Private template/font assets and the PDF.js worker are included explicitly in production traces. Use Node.js 20.19 or newer for the pinned PDF.js release. The test suite mocks the email provider and never sends real correspondence. `node scripts/check-letters.cjs` checks importing, validation, access control, package preservation, PDF pagination, provider failures and PDF attachments.
