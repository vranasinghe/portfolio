import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { ADMIN_COOKIE, isAdmin } from "@/lib/adminSession";
import { makeLetterPdf } from "@/lib/letterDocument";
import { letterFilename } from "@/lib/letterContent";
import { readLetter } from "@/lib/letterValidation";
import { createThrottle, readSubmission, RequestError, textField } from "@/lib/requestSafety";

export const runtime = "nodejs";
const throttle = createThrottle(5);

export async function POST(request: NextRequest) {
  if (!isAdmin(request.cookies.get(ADMIN_COOKIE)?.value)) return NextResponse.json({ error: "Your admin session has expired. Log in again to continue." }, { status: 401 });
  try {
    const body = await readSubmission(request, 100000);
    const letter = readLetter(body);
    const to = textField(body, "to", 254, true);
    const message = textField(body, "message", 3000);
    const deliveryId = textField(body, "deliveryId", 36, true);
    if (!/^[^\s@<>;,\r\n]+@[^\s@<>;,\r\n]+\.[^\s@<>;,\r\n]+$/.test(to)) throw new RequestError("Enter one valid recipient email address.", 400);
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(deliveryId)) throw new RequestError("Refresh the page and try sending again.", 400);
    if (!letter.subject) throw new RequestError("Add a subject before sending the letter.", 400);
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.LETTER_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !from) return NextResponse.json({ error: "Email is not configured. Set RESEND_API_KEY and LETTER_FROM_EMAIL (or CONTACT_FROM_EMAIL) on the server. You can still download and share the PDF." }, { status: 503 });
    throttle();
    const pdf = await makeLetterPdf(letter);
    const replyTo = process.env.LETTER_REPLY_TO_EMAIL || process.env.CONTACT_TO_EMAIL;
    const { data, error } = await new Resend(apiKey).emails.send({
      from, to: [to], ...(replyTo ? { replyTo } : {}), subject: letter.subject,
      text: message || `Hello${letter.recipientName ? " " + letter.recipientName : ""},\n\nPlease find the attached letter regarding ${letter.subject}.\n\n${letter.closing}\n${letter.senderName}`,
      attachments: [{ filename: letterFilename(letter, "pdf"), content: pdf }],
    }, { idempotencyKey: `admin-letter/${deliveryId}` });
    if (error || !data?.id) return NextResponse.json({ error: "The email provider did not accept the letter. Check the sender domain and recipient, then retry. The PDF is still available to download." }, { status: 502 });
    return NextResponse.json({ ok: true, id: data.id, to }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof RequestError ? error.message : "Could not send the letter. Please try again." }, { status: error instanceof RequestError ? error.status : 502 });
  }
}
