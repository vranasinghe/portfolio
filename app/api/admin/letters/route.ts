import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, isAdmin } from "@/lib/adminSession";
import { makeLetterDocx, makeLetterPdf } from "@/lib/letterDocument";
import { letterFilename } from "@/lib/letterContent";
import { readLetter } from "@/lib/letterValidation";
import { createThrottle, readSubmission, RequestError } from "@/lib/requestSafety";

export const runtime = "nodejs";
const throttle = createThrottle(90);

export async function POST(request: NextRequest) {
  if (!isAdmin(request.cookies.get(ADMIN_COOKIE)?.value)) return NextResponse.json({ error: "Your admin session has expired. Log in again to continue." }, { status: 401 });
  try {
    const body = await readSubmission(request, 100000);
    throttle();
    const letter = readLetter(body);
    if (body.format !== "pdf" && body.format !== "docx") throw new RequestError("Choose PDF or Word format.", 400);
    const format = body.format;
    const bytes = format === "pdf" ? await makeLetterPdf(letter) : await makeLetterDocx(letter);
    return new NextResponse(new Uint8Array(bytes), { headers: {
      "Content-Type": format === "pdf" ? "application/pdf" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${letterFilename(letter, format)}"`,
      "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff",
    } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof RequestError ? error.message : "Could not create the letter. Please try again." }, { status: error instanceof RequestError ? error.status : 500 });
  }
}
