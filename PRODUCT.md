# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Venuja Ranasinghe uses the password-protected admin panel to manage client correspondence and reviews. Public visitors explore the portfolio.

## Product Purpose

The portfolio presents Venuja's work. The private letter service turns pasted correspondence into a letter using the supplied VKR Word template, with PDF and editable Word downloads, PDF email attachments, and WhatsApp sharing.

## Operating Context

Existing Next.js 15 and React 19 project. The letter service belongs exclusively in the admin panel; the user explicitly excluded the public landing page from this work. Existing admin sessions protect correspondence.

## Capabilities and Constraints

The user supplies letter content and reviews the result before sending. Email uses the existing Resend integration. WhatsApp file sharing depends on device/browser support; desktop fallback downloads a PDF for attachment. Do not send sample correspondence to real recipients during verification.

## Brand Commitments

The supplied VKR Letterhead Arial.docx controls the letter identity. Preserve its letterhead graphics, footer, contact details, signature identity, and Word formatting. Extend the existing admin interface rather than redesigning the public site.

## Evidence on Hand

Retained template: assets/letters/vkr-letterhead.docx. Existing admin authentication: lib/adminSession.ts. Existing email integration: app/api/contact/route.ts. No example letter body was supplied.
