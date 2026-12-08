const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const PizZip = require('pizzip');
const { PDFDocument } = require('pdf-lib');
const { NextRequest } = require('next/server');
const root = path.resolve(__dirname, '..');
let checks = 0;
const check = (condition, label) => { assert.ok(condition, label); checks++; };
function load(file, mocks = {}, env = {}, cache = {}) {
  if (cache[file]) return cache[file].exports;
  const code = ts.transpileModule(fs.readFileSync(path.join(root, file), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  const mod = { exports: {} }; cache[file] = mod;
  const req = name => name in mocks ? mocks[name] : name.startsWith('@/') ? load(name.slice(2) + '.ts', mocks, env, cache) : require(name);
  vm.runInThisContext('(function(require,module,exports,process){' + code + '\n})', { filename: file })(req, mod, mod.exports, { env, cwd: () => root });
  return mod.exports;
}
const testEnv = { REVIEW_INVITE_SECRET: 'letter-test-secret-never-production-12345' };
const { newLetter, importLetter } = load('lib/letterContent.ts');
const { readLetter } = load('lib/letterValidation.ts');
const { makeLetterDocx, makeLetterPdf } = load('lib/letterDocument.ts');
const { createSessionCookieValue } = load('lib/adminSession.ts', {}, testEnv);
const cookie = 'vr_admin=' + createSessionCookieValue();
const request = (body, options = {}) => new NextRequest('http://localhost:3000/api/admin/letters', { method: 'POST', headers: { 'content-type': 'application/json', ...(options.auth === false ? {} : { cookie }), ...options.headers }, body: JSON.stringify(body) });
const sample = { ...newLetter(), date: '2026-12-08', recipientName: 'Alex Morgan', jobTitle: 'Project Manager', company: 'Example Company (test only)', streetAddress: '12 Sample Road', cityPostal: 'Colombo 00100', reference: 'VKR/2026/TEST', subject: 'Website handover — sample letter', body: 'This is a synthetic test letter for the website handover. The agreed project files are ready for your review.\n\nPlease review the attached materials and let me know if you need any clarification. Thank you for the opportunity to work together.' };

async function main() {
  const parsed = importLetter('Alex Morgan\nExample Company\n12 Sample Road\nColombo 00100\nDate: 8 December 2026\nRef: VKR/TEST\nSubject: Website handover\n\nDear Alex,\n\nThe website is ready.\n\nKind regards,\nVenuja Ranasinghe\nDeveloper, VKR');
  check(parsed.subject === 'Website handover' && parsed.reference === 'VKR/TEST', 'Import subject/reference');
  check(parsed.company === 'Example Company' && parsed.cityPostal === 'Colombo 00100', 'Four-line recipient address retains its contents');
  check(parsed.body === 'The website is ready.' && parsed.salutation === 'Dear Alex,' && parsed.closing === 'Kind regards,', 'Full letter separates body, greeting and closing');
  check(importLetter('Please keep all of this text.\n\nIncluding this paragraph.').body.includes('Including this paragraph.'), 'Body-only paste is preserved');
  const ambiguous = 'one\ntwo\nthree\nfour\nfive\nsix\nDear Alex,\nBody';
  check(importLetter(ambiguous).body === ambiguous, 'Ambiguous pasted prefixes are not discarded');
  const longSignature = importLetter('Dear Alex,\n\nBody text.\n\nKind regards,\nVenuja\nDeveloper\n+94 70 123 4567');
  check(longSignature.body.includes('Kind regards,') && !longSignature.closing, 'Ambiguous signatures stay in the body without generating a duplicate closing');
  for (const patch of [{ body: '' }, { date: '2026-02-30' }, { subject: 'Header\ninjection' }, { body: 'bad\u0000xml' }]) {
    assert.throws(() => readLetter({ ...sample, ...patch })); checks++;
  }
  const template = new PizZip(fs.readFileSync(path.join(root, 'assets/letters/vkr-letterhead.docx')));
  const docxBytes = await makeLetterDocx(readLetter(sample));
  const docx = new PizZip(docxBytes);
  const xml = docx.file('word/document.xml').asText();
  check(!/\[(?:Recipient|Job Title|Company|Street|City|Subject|Opening|Main|Closing|22 November|VKR\/2026)/.test(xml), 'Original placeholders removed');
  check(xml.includes('Alex Morgan') && xml.includes('Website handover — sample letter') && xml.includes('8 December 2026'), 'Word fields filled');
  for (const name of Object.keys(template.files).filter(name => !template.files[name].dir && name !== 'word/document.xml')) {
    check(template.file(name).asNodeBuffer().equals(docx.file(name).asNodeBuffer()), 'Preserve-only template part: ' + name);
  }
  const hostile = new PizZip(await makeLetterDocx({ ...sample, recipientName: 'Alex & <Company>', body: '[Recipient Name]\n\nSincerely,\n\n<w:t>Literal & text</w:t>' })).file('word/document.xml').asText();
  check(hostile.includes('&lt;w:t&gt;Literal &amp; text&lt;/w:t&gt;'), 'Word text is escaped');
  check(hostile.includes('[Recipient Name]'), 'Pasted slot-like body is not substituted');
  const pdfBytes = await makeLetterPdf(sample);
  const pdf = await PDFDocument.load(pdfBytes);
  check(pdf.getPageCount() === 1 && pdf.getTitle() === sample.subject, 'Short PDF is one page with correct metadata');
  const long = { ...sample, body: Array.from({ length: 22 }, (_, index) => `Paragraph ${index + 1}. ` + 'This synthetic paragraph verifies that longer correspondence wraps safely and continues with the letterhead on subsequent pages. '.repeat(3)).join('\n\n') };
  const longPdfBytes = await makeLetterPdf(long);
  check((await PDFDocument.load(longPdfBytes)).getPageCount() > 2, 'Long correspondence paginates');
  await assert.rejects(() => makeLetterPdf({ ...sample, body: 'Unsupported character: 😀' }), /cannot display/); checks++;

  const api = load('app/api/admin/letters/route.ts', {}, testEnv);
  check((await api.POST(request({ ...sample, format: 'pdf' }, { auth: false }))).status === 401, 'PDF API requires admin session');
  check((await api.POST(request({ ...sample, format: 'pdf' }, { headers: { origin: 'https://untrusted.example' } }))).status === 403, 'Cross-origin generation rejected');
  check((await api.POST(request({ ...sample, format: 'exe' }))).status === 400, 'Unknown format rejected');
  const response = await api.POST(request({ ...sample, format: 'pdf' }));
  check(response.status === 200 && response.headers.get('content-type') === 'application/pdf' && response.headers.get('cache-control').includes('no-store'), 'Authenticated download returns a private PDF');
  const worker = load('app/api/admin/letters/worker/route.ts', {}, testEnv);
  check((await worker.GET(request({}, { auth: false }))).status === 401, 'Preview worker is protected');
  const workerResponse = await worker.GET(request({}));
  check(workerResponse.status === 200 && workerResponse.headers.get('content-type').includes('javascript'), 'Authenticated preview worker is served locally');
  let sentPayload, sentOptions, calls = 0;
  const mailer = { Resend: class { emails = { send: async (payload, options) => { calls++; sentPayload = payload; sentOptions = options; return { data: { id: 'mock-message-id' }, error: null }; } }; } };
  const emailEnv = { ...testEnv, RESEND_API_KEY: 'mock-key', LETTER_FROM_EMAIL: 'VKR <letters@example.com>' };
  const send = load('app/api/admin/letters/send/route.ts', { resend: mailer }, emailEnv);
  const mail = { ...sample, to: 'recipient@example.com', message: 'Test-only email body.', deliveryId: 'a0000000-0000-4000-8000-000000000001' };
  check((await send.POST(request(mail, { auth: false }))).status === 401 && calls === 0, 'Unauthorized email cannot send');
  check((await send.POST(request(mail, { headers: { origin: 'https://untrusted.example' } }))).status === 403 && calls === 0, 'Cross-origin email cannot send');
  check((await send.POST(request({ ...mail, to: 'a@example.com,b@example.com' }))).status === 400 && calls === 0, 'Only one validated email recipient');
  check((await send.POST(request({ ...mail, subject: '' }))).status === 400 && calls === 0, 'Email subject required');
  const sentResponse = await send.POST(request(mail));
  check(sentResponse.status === 200 && calls === 1 && sentPayload.to[0] === mail.to, 'Authorized PDF email accepted by mocked provider');
  check(sentPayload.attachments[0].filename.endsWith('.pdf') && sentPayload.attachments[0].content.subarray(0, 5).toString() === '%PDF-', 'Email attaches a real generated PDF');
  check(sentOptions.idempotencyKey === 'admin-letter/' + mail.deliveryId, 'Retries carry provider idempotency key');
  const missing = load('app/api/admin/letters/send/route.ts', { resend: mailer }, testEnv);
  check((await missing.POST(request(mail))).status === 503 && calls === 1, 'Unconfigured delivery fails without sending');
  const broken = load('app/api/admin/letters/send/route.ts', { resend: { Resend: class { emails = { send: async () => ({ error: { message: 'provider failure' }, data: null }) }; } } }, emailEnv);
  check((await broken.POST(request(mail))).status === 502, 'Provider failure remains visible');
  const out = path.join(root, '.codex-tmp/letters'); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'sample.docx'), docxBytes);
  fs.writeFileSync(path.join(out, 'sample.pdf'), pdfBytes);
  fs.writeFileSync(path.join(out, 'long-sample.pdf'), longPdfBytes);
  fs.writeFileSync(path.join(out, 'sample.json'), JSON.stringify(sample, null, 2));
  console.log(`Passed ${checks} letter checks. Email provider mocked; no messages sent.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
