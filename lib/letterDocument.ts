import { readFile } from "node:fs/promises";
import path from "node:path";
import PizZip from "pizzip";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, PDFFont, PDFPage, rgb } from "pdf-lib";
import { formatLetterDate, letterSalutation, type LetterContent } from "@/lib/letterContent";
import { RequestError } from "@/lib/requestSafety";

let templatePromise: Promise<Buffer> | undefined;
function template() { return templatePromise ??= readFile(path.join(process.cwd(), "assets/letters/vkr-letterhead.docx")); }
const xmlEscape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const xmlText = (text: string) => text.split("\n").map(xmlEscape).join("</w:t><w:br/><w:t xml:space=\"preserve\">");

export async function makeLetterDocx(letter: LetterContent) {
  const zip = new PizZip(await template());
  let xml = zip.file("word/document.xml")!.asText();
  const paragraphs = Array.from(xml.matchAll(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g), match => match[0]);
  const findParagraph = (marker: string) => {
    const paragraph = paragraphs.find(item => item.includes(marker));
    if (!paragraph) throw new Error("Letter template does not contain " + marker);
    return paragraph;
  };
  const opening = findParagraph("[Opening paragraph");
  const main = findParagraph("[Main paragraph");
  const ending = findParagraph("[Closing paragraph");
  const chunks = letter.body.split(/\n[\t ]*\n/).filter(Boolean);
  const bodyXml = chunks.map(chunk => opening.replace(/<w:t\b[^>]*>[\s\S]*?<\/w:t>/, () => `<w:t xml:space="preserve">${xmlText(chunk)}</w:t>`)).join("");
  const replacements: Record<string, string> = {
    "[Recipient Name]": letter.recipientName, "[Job Title]": letter.jobTitle,
    "[Company Name]": letter.company, "[Street Address]": letter.streetAddress,
    "[City, Postal Code]": letter.cityPostal, "[22 November 2026]": formatLetterDate(letter.date),
    "[VKR/2026/001]": letter.reference, "[Subject of the letter]": letter.subject,
    "Dear [Recipient Name],": letterSalutation(letter), "Sincerely,": letter.closing,
    "Venuja Ranasinghe": letter.senderName, " Developer , VKR": letter.senderRole,
  };
  // Replace only original text nodes, once. User text is never interpreted as markup or placeholders.
  xml = xml.replace(/<w:t\b([^>]*)>([\s\S]*?)<\/w:t>/g, (node, attributes: string, value: string) => {
    if (value === "   Subject: [Subject of the letter]") return `<w:t${attributes}>${xmlEscape(letter.subject ? "   Subject: " + letter.subject : "")}</w:t>`;
    return Object.hasOwn(replacements, value) ? `<w:t${attributes}>${xmlEscape(replacements[value])}</w:t>` : node;
  });
  // Keep the closing/signature block together and allow body lines to grow with content.
  xml = xml.replace(/<w:spacing w:after="300" w:before="0" w:line="360" w:lineRule="exact"\/>/g, '<w:spacing w:after="300" w:before="0" w:line="360" w:lineRule="atLeast"/>');
  for (const marker of [letter.closing, letter.senderName, letter.senderRole]) {
    if (!marker) continue;
    const escaped = xmlEscape(marker);
    xml = xml.replace(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g, paragraph => paragraph.includes(`<w:t xml:space="preserve">${escaped}</w:t>`) ? paragraph.replace("<w:pPr>", "<w:pPr><w:keepNext/>") : paragraph);
  }
  // The last signature paragraph must not keep an empty paragraph on the next page.
  const last = xml.lastIndexOf("<w:keepNext/>");
  if (last >= 0) xml = xml.slice(0, last) + xml.slice(last).replace("<w:keepNext/>", "");
  xml = xml.replace("<w:pPr><w:pBdr>", "<w:pPr><w:keepNext/><w:pBdr>");
  // Insert user paragraphs last so content resembling a template slot is never substituted.
  const currentOpening = xml.match(/<w:p(?:\s[^>]*)?>[\s\S]*?\[Opening paragraph[\s\S]*?<\/w:p>/)?.[0];
  // Replace by exact original paragraph, with the documented line-height change applied.
  const adjustedOpening = opening.replace('w:lineRule="exact"', 'w:lineRule="atLeast"');
  if (!currentOpening || !xml.includes(adjustedOpening)) throw new Error("The body slot is missing.");
  xml = xml.replace(adjustedOpening, () => bodyXml.replace(/w:lineRule="exact"/g, 'w:lineRule="atLeast"'))
    .replace(main.replace('w:lineRule="exact"', 'w:lineRule="atLeast"'), "")
    .replace(ending.replace('w:lineRule="exact"', 'w:lineRule="atLeast"'), "");
  zip.file("word/document.xml", xml);
  return zip.generate({ type: "nodebuffer", compression: "DEFLATE" });
}

function wrapText(text: string, font: PDFFont, size: number, width: number) {
  const lines: string[] = [];
  for (const original of text.replace(/\t/g, "    ").split("\n")) {
    let line = "";
    for (const word of original.split(/ +/)) {
      const next = line ? line + " " + word : word;
      if (font.widthOfTextAtSize(next, size) <= width) { line = next; continue; }
      if (line) { lines.push(line); line = ""; }
      for (const char of word) {
        if (font.widthOfTextAtSize(line + char, size) > width && line) { lines.push(line); line = ""; }
        line += char;
      }
    }
    lines.push(line);
  }
  return lines;
}

export async function makeLetterPdf(letter: LetterContent) {
  const zip = new PizZip(await template());
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const fontDirectory = path.join(process.cwd(), "assets/letters");
  const [regularBytes, boldBytes] = await Promise.all([readFile(path.join(fontDirectory, "Arimo-Regular.woff")), readFile(path.join(fontDirectory, "Arimo-Bold.woff"))]);
  const regular = await pdf.embedFont(regularBytes, { subset: true });
  const bold = await pdf.embedFont(boldBytes, { subset: true });
  const supported = new Set(regular.getCharacterSet());
  const unsupported = [...new Set(Array.from(Object.values(letter).join("")))].filter(char => !/[\n\r\t]/.test(char) && !supported.has(char.codePointAt(0)!));
  if (unsupported.length) throw new RequestError(`The PDF font cannot display these characters: ${unsupported.slice(0, 8).join(" ")}. Replace them or download the Word version.`, 400);
  const header = await pdf.embedPng(zip.file("word/media/85b98daff08f97420127de88859da8602c2ff250.png")!.asUint8Array());
  const footer = await pdf.embedPng(zip.file("word/media/380a6612152c87d8b7e5e4f7c1507b4c5c056c93.png")!.asUint8Array());
  const width = 595.5, height = 842.25, left = 54, right = width - 54, contentWidth = right - left;
  let page!: PDFPage, y = 0;
  const ink = rgb(20 / 255, 22 / 255, 26 / 255), muted = rgb(90 / 255, 96 / 255, 108 / 255);
  function draw(text: string, x: number, baseline: number, size = 10, font = regular, color = ink) { page.drawText(text, { x, y: baseline, size, font, color }); }
  function rightText(text: string, baseline: number, size = 10, font = regular, edge = right) { draw(text, edge - font.widthOfTextAtSize(text, size), baseline, size, font); }
  function addPage() {
    page = pdf.addPage([width, height]);
    page.drawImage(header, { x: 0, y: height - 159.75, width, height: 159.75 });
    page.drawImage(footer, { x: 0, y: 0.25, width, height: 57 });
    rightText("WEB DESIGN & DEVELOPMENT", height - 38, 8.5, bold, right + 12);
    ["venuja.online", "venuja.dev@gmail.com", "+94 70 682 7870", "Padukka , Sri Lanka"].forEach((text, index) => rightText(text, height - 64 - index * 16.75, 10.5, regular, right - 3.7));
    draw("Websites · Web Apps · UI/UX", left, 24, 10.5, regular, muted);
    draw("venuja.online", width - 118, 24, 10, bold, rgb(1, 1, 1));
    y = height - 198;
  }
  function ensure(space: number) { if (y - space < 72) addPage(); }
  function paragraph(text: string, options: { font?: PDFFont; size?: number; after?: number; x?: number; maxWidth?: number } = {}) {
    const font = options.font || regular, size = options.size || 10;
    const lines = wrapText(text, font, size, options.maxWidth || contentWidth);
    for (let index = 0; index < lines.length; index++) {
      // Keep the final two lines of a paragraph together where possible.
      ensure(index === lines.length - 2 ? 36 : 18);
      draw(lines[index], options.x ?? left, y - size, size, font);
      y -= 18;
    }
    y -= options.after ?? 15;
  }
  addPage();
  const addressTop = y;
  for (const [index, text] of [letter.recipientName, letter.jobTitle, letter.company, letter.streetAddress, letter.cityPostal].filter(Boolean).entries()) {
    paragraph(text, { font: index === 0 ? bold : regular, maxWidth: contentWidth / 2 - 18, after: 0 });
  }
  const addressBottom = y;
  rightText("DATE", addressTop - 7, 7, bold);
  rightText(formatLetterDate(letter.date), addressTop - 23);
  if (letter.reference) {
    rightText("REF", addressTop - 44, 7, bold);
    const refLines = wrapText(letter.reference, regular, 10, contentWidth / 2 - 10);
    refLines.forEach((line, index) => rightText(line, addressTop - 60 - index * 16));
    y = Math.min(addressBottom, addressTop - 60 - refLines.length * 16);
  } else y = Math.min(addressBottom, addressTop - 36);
  y -= 20;
  if (letter.subject) {
    const subjectLines = wrapText("Subject: " + letter.subject, bold, 11, contentWidth - 24);
    ensure(subjectLines.length * 18 + 50);
    page.drawRectangle({ x: left, y: y - 9, width: 14.25, height: 5.25, color: rgb(0.075, 0.3, 0.92) });
    paragraph("Subject: " + letter.subject, { font: bold, size: 11, after: 18, x: left + 24, maxWidth: contentWidth - 24 });
  }
  paragraph(letterSalutation(letter));
  for (const chunk of letter.body.split(/\n[\t ]*\n/).filter(Boolean)) paragraph(chunk);
  const closingHeight = 48 + [letter.closing, letter.senderName, letter.senderRole].filter(Boolean).reduce((total, text) => total + wrapText(text, text === letter.senderName ? bold : regular, 10, contentWidth).length * 18, 0);
  ensure(closingHeight);
  if (letter.closing) paragraph(letter.closing, { after: 0 });
  y -= 36;
  page.drawLine({ start: { x: left, y }, end: { x: left + 150, y }, thickness: 0.5, color: ink });
  y -= 6;
  if (letter.senderName) paragraph(letter.senderName, { font: bold, after: 0 });
  if (letter.senderRole) paragraph(letter.senderRole, { after: 0 });
  const pages = pdf.getPages();
  if (pages.length > 1) for (let i = 0; i < pages.length; i++) pages[i].drawText(`${i + 1} / ${pages.length}`, { x: width - 200, y: 25, size: 8, font: regular, color: rgb(1, 1, 1) });
  pdf.setTitle(letter.subject || "VKR letter");
  pdf.setAuthor(letter.senderName || "VKR");
  pdf.setCreator("VKR admin letters");
  return Buffer.from(await pdf.save());
}
