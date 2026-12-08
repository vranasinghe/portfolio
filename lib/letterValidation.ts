import { textField, RequestError } from "@/lib/requestSafety";
import type { LetterContent } from "@/lib/letterContent";

export function readLetter(body: Record<string, unknown>): LetterContent {
  const limits = { recipientName: 160, jobTitle: 160, company: 200, streetAddress: 250, cityPostal: 200, date: 10, reference: 100, subject: 240, salutation: 200, body: 20000, closing: 100, senderName: 160, senderRole: 160 };
  const result = {} as LetterContent;
  for (const key of Object.keys(limits) as (keyof LetterContent)[]) {
    result[key] = textField(body, key, limits[key], key === "body" || key === "date").replace(/\r\n?/g, "\n");
    if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/u.test(result[key]) || (key !== "body" && /[\r\n\t]/.test(result[key]))) throw new RequestError(`Remove invalid characters from ${key}.`, 400);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(result.date) || Number.isNaN(Date.parse(result.date)) || new Date(result.date).toISOString().slice(0, 10) !== result.date) throw new RequestError("Choose a valid letter date.", 400);
  return result;
}
