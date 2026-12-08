/** Shared letter fields and conservative plain-text import. No AI or external requests. */
export type LetterContent = {
  recipientName: string;
  jobTitle: string;
  company: string;
  streetAddress: string;
  cityPostal: string;
  date: string;
  reference: string;
  subject: string;
  salutation: string;
  body: string;
  closing: string;
  senderName: string;
  senderRole: string;
};

export function newLetter(): LetterContent {
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Colombo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return { recipientName: "", jobTitle: "", company: "", streetAddress: "", cityPostal: "", date, reference: "", subject: "", salutation: "", body: "", closing: "Sincerely,", senderName: "Venuja Ranasinghe", senderRole: "Developer, VKR" };
}

export function formatLetterDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date + "T12:00:00Z"));
}

export function letterFilename(letter: LetterContent, format: "pdf" | "docx") {
  const name = (letter.subject || "VKR letter").normalize("NFKD").replace(/[^a-zA-Z0-9 -]/g, "").trim().replace(/\s+/g, "-").slice(0, 80) || "VKR-letter";
  return `${name}.${format}`;
}

export function letterSalutation(letter: LetterContent) {
  return letter.salutation || (letter.recipientName ? `Dear ${letter.recipientName},` : "Dear Sir/Madam,");
}

export function importLetter(text: string): Partial<LetterContent> {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const result: Partial<LetterContent> = {};
  const greeting = lines.findIndex(line => /^(Dear\s+.+|To whom it may concern)[,:!]?$/i.test(line.trim()));
  // Only interpret metadata before the greeting, or a Subject/Ref at the beginning.
  const prefixEnd = greeting >= 0 ? greeting : Math.min(3, lines.length);
  const address: string[] = [];
  const consumed = new Set<number>();
  for (let i = 0; i < prefixEnd; i++) {
    const line = lines[i].trim();
    let match: RegExpMatchArray | null;
    if ((match = line.match(/^(?:subject|re)\s*:\s*(.+)$/i))) { result.subject = match[1]; consumed.add(i); }
    else if ((match = line.match(/^(?:ref|reference)\s*:\s*(.+)$/i))) { result.reference = match[1]; consumed.add(i); }
    else if (/^(?:date\s*:\s*)?(?:\d{4}-\d{2}-\d{2}|\d{1,2}\s+[A-Za-z]+\s+\d{4})$/i.test(line)) {
      const parsed = new Date(line.replace(/^date\s*:\s*/i, "") + " 12:00:00 UTC");
      if (!Number.isNaN(parsed.getTime())) { result.date = parsed.toISOString().slice(0, 10); consumed.add(i); }
    } else if (line && greeting >= 0) address.push(line);
  }
  if (greeting >= 0) {
    result.salutation = lines[greeting].trim();
    if (address.length > 0 && address.length <= 5) {
      result.recipientName = address[0];
      if (address.length === 5) [result.jobTitle, result.company, result.streetAddress, result.cityPostal] = address.slice(1);
      else {
        if (address[1]) result.company = address[1];
        if (address[2]) result.streetAddress = address[2];
        if (address[3]) result.cityPostal = address[3];
      }
    } else if (address.length > 5) {
      // An ambiguous prefix belongs to the letter. Never silently discard it.
      return { body: text.trim() };
    }
  }
  let bodyLines = greeting >= 0 ? lines.slice(greeting + 1) : lines.filter((_, index) => !consumed.has(index));
  const closingIndex = bodyLines.findIndex((line, index) => index >= bodyLines.length - 5 && /^(?:yours sincerely|sincerely|best regards|kind regards|regards|yours faithfully)[,.]?$/i.test(line.trim()));
  if (closingIndex >= 0) {
    const signature = bodyLines.slice(closingIndex + 1).map(line => line.trim()).filter(Boolean);
    if (signature.length <= 2) {
      result.closing = bodyLines[closingIndex].trim();
      if (signature[0]) result.senderName = signature[0];
      if (signature[1]) result.senderRole = signature[1];
      bodyLines = bodyLines.slice(0, closingIndex);
    }
  }
  result.body = bodyLines.join("\n").trim();
  return Object.fromEntries(Object.entries(result).filter(([, value]) => value !== undefined));
}
