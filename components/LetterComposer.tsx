"use client";

import { useEffect, useRef, useState } from "react";
import { Download, FileText, Mail, MessageCircle, RefreshCw, LogOut, ExternalLink } from "lucide-react";
import { importLetter, letterFilename, newLetter, type LetterContent } from "@/lib/letterContent";
import styles from "./LetterComposer.module.css";
import LetterPdfPreview from "./LetterPdfPreview";

type Preview = { url: string; blob: Blob; snapshot: string };

async function responseError(response: Response, fallback: string) {
  try { return (await response.json()).error || fallback; } catch { return fallback; }
}

async function generate(letter: LetterContent, format: "pdf" | "docx", signal?: AbortSignal) {
  const response = await fetch("/api/admin/letters", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...letter, format }), signal });
  if (!response.ok) throw new Error(await responseError(response, "Could not create the letter. Try again."));
  return response.blob();
}

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export default function LetterComposer({ emailConfigured }: { emailConfigured: boolean }) {
  const [letter, setLetter] = useState<LetterContent>(newLetter);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [previewError, setPreviewError] = useState("");
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [importNotice, setImportNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [retry, setRetry] = useState(0);
  const [to, setTo] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsAppReady, setWhatsAppReady] = useState(false);
  const [sent, setSent] = useState(false);
  const [confirmSend, setConfirmSend] = useState(false);
  const deliveryId = useRef("");
  const snapshot = JSON.stringify(letter);
  const hasBody = !!letter.body.trim();
  const currentPreview = preview?.snapshot === snapshot;
  const waiting = hasBody && !currentPreview && !previewError;

  useEffect(() => {
    setPreviewError("");
    if (!letter.body.trim()) { setPreview(null); return; }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const blob = await generate(JSON.parse(snapshot), "pdf", controller.signal);
        if (!controller.signal.aborted) setPreview({ blob, url: URL.createObjectURL(blob), snapshot });
      } catch (error) {
        if (!controller.signal.aborted) setPreviewError(error instanceof Error ? error.message : "Could not preview the letter.");
      }
    }, 800);
    return () => { clearTimeout(timer); controller.abort(); };
    // snapshot includes all letter fields; debounce regenerates only after editing pauses.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snapshot, retry]);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url); }, [preview]);
  useEffect(() => { deliveryId.current = ""; setSent(false); setConfirmSend(false); setWhatsAppReady(false); setNotice(""); }, [snapshot, to, emailMessage, phone]);

  function update(key: keyof LetterContent, value: string) {
    setLetter(previous => ({ ...previous, [key]: value })); setActionError("");
  }

  async function run(name: string, action: () => Promise<void>) {
    setBusy(name); setActionError(""); setNotice("");
    try { await action(); } catch (error) { setActionError(error instanceof Error ? error.message : "Please try again."); } finally { setBusy(""); }
  }

  async function pdfBlob() { return currentPreview && preview ? preview.blob : generate(letter, "pdf"); }

  function field(key: keyof LetterContent, label: string, options: { type?: string; placeholder?: string; max?: number } = {}) {
    return <label className={styles.field}>{label}<input type={options.type || "text"} value={letter[key]} maxLength={options.max || 160} placeholder={options.placeholder} onChange={event => update(key, event.target.value)} required={key === "date"} /></label>;
  }

  return <div className={styles.workspace}>
    <div className={styles.editor}>
      <section aria-labelledby="letter-content-title">
        <div className={styles.sectionTitle}><h2 id="letter-content-title">Letter content</h2><span>{letter.body.length.toLocaleString()} / 20,000</span></div>
        <label className={styles.field}>Paste your letter
          <textarea className={styles.body} maxLength={20000} value={letter.body} placeholder={"Paste the letter body here, or paste a complete letter with a Subject: line and Dear… greeting."} onChange={event => update("body", event.target.value)} onPaste={event => {
            const input = event.currentTarget;
            if (input.value && (input.selectionStart !== 0 || input.selectionEnd !== input.value.length)) return;
            const pasted = event.clipboardData.getData("text/plain");
            if (!pasted || pasted.length > 20000) return;
            event.preventDefault();
            const imported = importLetter(pasted);
            setLetter(previous => ({ ...previous, ...imported }));
            const detected = Object.keys(imported).filter(key => key !== "body");
            setImportNotice(detected.length ? "Letter details detected. Review the fields below before sending." : "Content added. Add a subject and recipient details below.");
          }} aria-describedby="paste-help" />
        </label>
        <p id="paste-help" className={styles.help}>Formatting updates automatically. Your wording stays as pasted; no AI service receives it.</p>
        {importNotice && <p role="status" className={styles.help}>{importNotice}</p>}
        <div className={styles.subject}>{field("subject", "Subject", { max: 240, placeholder: "What is this letter about?" })}</div>
      </section>

      <details className={styles.details} open>
        <summary>Recipient and letter details</summary>
        <div className={styles.fieldGrid}>
          {field("recipientName", "Recipient name")}{field("company", "Company", { max: 200 })}
          {field("jobTitle", "Job title")}{field("streetAddress", "Street address", { max: 250 })}
          {field("cityPostal", "City / postal code", { max: 200 })}{field("date", "Date", { type: "date", max: 10 })}
          {field("reference", "Reference (optional)", { max: 100, placeholder: "VKR/2026/001" })}{field("salutation", "Greeting (optional)", { max: 200, placeholder: letter.recipientName ? `Dear ${letter.recipientName},` : "Dear Sir/Madam," })}
        </div>
      </details>
      <details className={styles.details}>
        <summary>Closing and signature</summary>
        <div className={styles.fieldGrid}>{field("closing", "Closing", { max: 100 })}{field("senderName", "Sender name")}{field("senderRole", "Sender role")}</div>
        <p className={styles.help}>A blank signature line is included. The tool does not add a handwritten signature.</p>
      </details>
    </div>

    <section className={styles.preview} aria-labelledby="letter-preview-title">
      <div className={styles.previewHeading}><div><h2 id="letter-preview-title">Letter preview</h2><p className={styles.help} role="status">{previewError ? "Preview unavailable" : waiting ? "Updating your PDF…" : currentPreview ? "PDF ready · VKR letterhead" : "Your letter will appear here"}</p></div>{waiting && <RefreshCw className={styles.spinner} size={18} aria-hidden="true" />}</div>
      <div className={styles.actions}>
        <button className={styles.primary} disabled={!hasBody || !!busy} onClick={() => run("pdf", async () => { saveBlob(await pdfBlob(), letterFilename(letter, "pdf")); setNotice("PDF downloaded."); })}><Download size={17} />{busy === "pdf" ? "Creating…" : "Download PDF"}</button>
        <button className={styles.secondary} disabled={!hasBody || !!busy} onClick={() => run("docx", async () => { saveBlob(await generate(letter, "docx"), letterFilename(letter, "docx")); setNotice("Editable Word letter downloaded."); })}><FileText size={17} />{busy === "docx" ? "Creating…" : "Word"}</button>
        {currentPreview && preview && <a className={styles.textButton} href={preview.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} />Open PDF</a>}
      </div>
      {previewError && <div className={styles.error} role="alert"><p>{previewError}</p><button className={styles.textButton} onClick={() => setRetry(value => value + 1)}>Retry preview</button></div>}
      <div className={styles.paper} aria-busy={waiting}>
        {preview ? <><LetterPdfPreview blob={preview.blob} />{!currentPreview && <div className={styles.stale}>{previewError ? "Previous version shown. Update the content to refresh." : "Updating preview…"}</div>}</> : <div className={styles.empty}><FileText size={40} strokeWidth={1.2} /><h3>{waiting ? "Creating your letter…" : "Your content, on your letterhead"}</h3><p>Paste your letter content to see a PDF with your VKR header, footer, and signature block.</p></div>}
      </div>
      <p className={styles.help}>PDF uses Arial-compatible Arimo. The editable Word version retains Arial and the original template. Long letters continue onto additional pages.</p>
      <p className={styles.help}>Letters stay in this page while it is open. Reloading or leaving clears the draft.</p>
    </section>

    <div className={styles.deliveryColumn}>
      <section className={styles.delivery} aria-labelledby="letter-delivery-title">
        <h2 id="letter-delivery-title">Send your PDF</h2>
        <p className={styles.help}>Review the preview before sending. Downloads and sharing use the latest content.</p>
        <form onSubmit={event => { event.preventDefault(); setConfirmSend(true); setActionError(""); }} className={styles.emailForm}>
          <label className={styles.field}>Recipient email<input type="email" value={to} maxLength={254} onChange={event => setTo(event.target.value)} placeholder="client@example.com" required /></label>
          <label className={styles.field}>Email message (optional)<textarea rows={3} maxLength={3000} value={emailMessage} onChange={event => setEmailMessage(event.target.value)} placeholder="Please find your letter attached." /></label>
          {!emailConfigured && <p className={styles.help}>Email sending needs a configured sender. Set RESEND_API_KEY and LETTER_FROM_EMAIL in the server environment. PDF downloads and WhatsApp sharing are available.</p>}
          {!confirmSend ? <button className={styles.secondary} disabled={!hasBody || !letter.subject.trim() || !!busy || !emailConfigured || sent}><Mail size={17} />{sent ? "Accepted by email provider" : "Review email"}</button> : <div className={styles.confirmation}>
            <p>Send <strong>{letterFilename(letter, "pdf")}</strong> to <strong>{to}</strong>?</p>
            <div className={styles.actions}><button className={styles.primary} type="button" disabled={!!busy} onClick={() => run("email", async () => {
              deliveryId.current ||= crypto.randomUUID();
              const response = await fetch("/api/admin/letters/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...letter, to, message: emailMessage, deliveryId: deliveryId.current }) });
              if (!response.ok) throw new Error(await responseError(response, "Could not send the letter. Please try again."));
              setSent(true); setConfirmSend(false); setNotice(`Email accepted for ${to}. The PDF is attached. Acceptance does not confirm inbox delivery.`);
            })}><Mail size={17} />{busy === "email" ? "Sending…" : "Send PDF email"}</button><button type="button" className={styles.textButton} disabled={!!busy} onClick={() => setConfirmSend(false)}>Cancel</button></div>
          </div>}
        </form>
        <div className={styles.whatsapp}>
          <label className={styles.field}>WhatsApp number (optional)<input type="tel" value={phone} maxLength={24} onChange={event => setPhone(event.target.value)} placeholder="+94 70 123 4567" aria-describedby="whatsapp-help" /></label>
          <p id="whatsapp-help" className={styles.help}>Use an international number. On supported devices, choose WhatsApp in the share menu. Otherwise, download the PDF and attach it in WhatsApp.</p>
          <button className={styles.secondary} disabled={!hasBody || !!busy} onClick={() => run("whatsapp", async () => {
            const digits = phone.replace(/[+\s()-]/g, "");
            if (digits && !/^[1-9]\d{6,14}$/.test(digits)) throw new Error("Enter an international WhatsApp number, for example +94 70 123 4567.");
            const blob = await pdfBlob();
            const file = new File([blob], letterFilename(letter, "pdf"), { type: "application/pdf" });
            if (navigator.canShare?.({ files: [file] })) {
              try { await navigator.share({ files: [file], title: letter.subject || "VKR letter" }); setNotice("PDF shared through your device. Your device handles the recipient and delivery."); return; }
              catch (error) { if (error instanceof Error && error.name === "AbortError") return; }
            }
            saveBlob(blob, file.name); setWhatsAppReady(true); setNotice("PDF downloaded. Open WhatsApp below and attach the downloaded PDF to your conversation.");
          })}><MessageCircle size={17} />{busy === "whatsapp" ? "Preparing PDF…" : "Share PDF on WhatsApp"}</button>
          {whatsAppReady && <a className={styles.whatsappLink} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${phone.replace(/[+\s()-]/g, "")}?text=${encodeURIComponent(`Hello${letter.recipientName ? " " + letter.recipientName : ""}, please find my letter${letter.subject ? " regarding " + letter.subject : ""} attached.`)}`}><ExternalLink size={16} />Open WhatsApp, then attach PDF</a>}
        </div>
      </section>
      {actionError && <p className={styles.error} role="alert">{actionError}</p>}
      <p role="status" className={notice ? styles.notice : "sr-only"}>{notice}</p>
      <button className={styles.textButton} disabled={!!busy} onClick={() => run("logout", async () => { const response = await fetch("/api/admin/logout", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }); if (!response.ok) throw new Error("Could not log out. Try again."); window.location.reload(); })}><LogOut size={16} />Log out</button>
    </div>

  </div>;
}
