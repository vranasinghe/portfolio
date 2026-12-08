import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdmin } from "@/lib/adminSession";
import { AdminLogin } from "@/components/ReviewAdmin";
import AdminNav from "@/components/AdminNav";
import LetterComposer from "@/components/LetterComposer";

export const metadata = { title: "Letters | VKR Admin", robots: { index: false, follow: false }, alternates: { canonical: "/admin/letters" } };

export default async function LettersPage() {
  const admin = isAdmin((await cookies()).get(ADMIN_COOKIE)?.value);
  const emailConfigured = !!(process.env.RESEND_API_KEY && (process.env.LETTER_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL));
  return <main id="main-content" className="band-dark min-h-screen px-4 py-6 sm:px-8 sm:py-8">
    <div className="mx-auto max-w-[1440px]">
      <AdminNav />
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-3">Letters</h1>
      <p className="text-[var(--text-secondary)] max-w-2xl mb-8">Paste your content. Your VKR letterhead is ready. Review the letter, download it, or send the PDF.</p>
      {admin ? <LetterComposer emailConfigured={emailConfigured} /> : <section className="max-w-md border border-[var(--border-color)] bg-[var(--card-bg)] p-6 sm:p-8" aria-labelledby="letter-login-title">
        <h2 id="letter-login-title" className="text-xl font-semibold mb-2">Sign in to create letters</h2>
        <p className="text-sm text-[var(--text-muted)] mb-6">Use your existing admin password.</p>
        <AdminLogin />
      </section>}
    </div>
  </main>;
}
