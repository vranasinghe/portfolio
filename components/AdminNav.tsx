"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav() {
  const pathname = usePathname();
  return <nav aria-label="Admin navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-color)] pb-5 mb-8 text-sm">
    <span className="font-semibold mr-2">VKR Admin</span>
    {[{ href: "/admin/letters", label: "Letters" }, { href: "/admin/reviews", label: "Client reviews" }, { href: "/admin/review-link", label: "Review invitations" }].map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={"min-h-11 inline-flex items-center underline-offset-8 hover:underline " + (pathname === link.href ? "text-[var(--accent-color)] underline font-semibold" : "text-[var(--text-secondary)]")}>{link.label}</Link>)}
    <Link href="/" className="min-h-11 inline-flex items-center text-[var(--text-muted)] hover:underline sm:ml-auto">View portfolio</Link>
  </nav>;
}
