<div align="center">

# Venuja Ranasinghe — Portfolio

**Data Science & AI Undergraduate · Full-Stack Developer · Applied Machine Learning**

Personal portfolio and full-stack web application of **Venuja Ranasinghe** (B.Sc. Hons in IT — Data Science, SLIIT).

[![CI/CD Pipeline](https://github.com/vranasinghe/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/vranasinghe/portfolio/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=000000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-All_Rights_Reserved-111827?style=flat)](LICENSE)

[**Live Portfolio**](https://www.venuja.online) · [**Projects**](https://www.venuja.online/#projects) · [**LinkedIn**](https://www.linkedin.com/in/venuja-ranasinghe-522a63423/) · [**GitHub**](https://github.com/vranasinghe) · [**Email**](mailto:venujaranasinghe26@gmail.com)

</div>

---

## Overview

A production full-stack portfolio built with **Next.js 15 (App Router)**, **React 19**, and **TypeScript**, showcasing work across applied machine learning, data engineering, and web/mobile development.

Beyond a static showcase, this repository includes server-side integrations for transactional email delivery, live GitHub contribution visualization, an AI-assisted portfolio guide (**Vee**), a Supabase-backed client review workflow with signed single-use invitations, and a private admin letter composer with real-time PDF/Word generation.

> **Internship Availability:** Currently seeking a **Data Science / AI Internship** where I can contribute across machine learning, analytics, and full-stack engineering.

---

## Table of Contents

- [Architecture](#architecture)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Selected Projects](#selected-projects)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Scripts & CI/CD](#scripts--cicd)
- [Repository Structure](#repository-structure)
- [API Reference](#api-reference)
- [Admin Workflows](#admin-workflows)
- [Contact](#contact)
- [License](#license)

---

## Architecture

```mermaid
flowchart LR
    Client["Next.js 15 Client (React 19 + Tailwind + Framer Motion + Spline / Three.js)"]

    subgraph API["Next.js App Router API Layer"]
        Contact["/api/contact"]
        Vee["/api/vee"]
        GH["/api/github-activity"]
        Reviews["/api/reviews"]
        Admin["/api/admin/*"]
    end

    Client --> Contact
    Client --> Vee
    Client --> GH
    Client --> Reviews
    Client --> Admin

    Contact --> Resend["Resend Email API"]
    Vee --> Gemini["Google Gemini API (Optional)"]
    GH --> GitHub["GitHub GraphQL API"]
    Reviews --> Supabase["Supabase (PostgreSQL + RLS)"]
    Admin --> Supabase
    Admin --> Resend
    Admin --> Docs["In-Memory PDF / DOCX Engine (pdf-lib + pizzip)"]
```

---

## Key Features

### Public Portfolio Experience
- **Interactive 3D Hero:** Spline 3D scene, animated network particle background, and typewriter introduction.
- **Curated Project Showcase:** Alternating featured case-study rows and a filterable gallery organized by domain (`AI / ML`, `Data & BI`, `Full-Stack Web`, `Mobile App`, `Design`).
- **Vee — Portfolio Assistant:** Interactive guide grounded in [`data/portfolio.ts`](data/portfolio.ts), with optional Google Gemini topic matching and deterministic scripted fallbacks when no API key is configured.
- **GitHub Contribution Activity:** Live yearly contribution calendar fetched via GitHub GraphQL and cached server-side for one hour.
- **Responsive & Accessible UI:** Mobile-first layouts, skip-to-content navigation, modal focus traps, and `prefers-reduced-motion` support.

### Full-Stack & Admin Capabilities
- **Transactional Contact Pipeline:** Server-side delivery via Resend with input validation, same-origin checks, per-process rate limiting, and branded visitor confirmation emails whose replies route directly to the portfolio owner.
- **Client Reviews System:** Single-use HMAC-signed invitation links (`/review`), Supabase PostgreSQL persistence with Row Level Security, bundled JSON fallback (`data/approvedReviews.json`), and password-protected moderation (`/admin/reviews`, `/admin/review-link`).
- **Private Admin Letter Studio:** Password-protected document composer (`/admin/letters`) that formats pasted correspondence onto a VKR letterhead template, renders live PDF.js previews, exports PDF and `.docx` files, emails PDF attachments via Resend, and supports OS/WhatsApp sharing.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Framework & Language** | Next.js 15 (App Router), React 19, TypeScript 5 |
| **Styling & Motion** | Tailwind CSS 3.4, Framer Motion 11, Lucide React, React Icons |
| **3D & Visuals** | Spline (`@splinetool/react-spline`), Three.js (`@react-three/fiber`, `@react-three/drei`) |
| **Documents & Previews** | `pdf-lib`, `@pdf-lib/fontkit`, `pdfjs-dist`, `pizzip` |
| **Backend Services** | Resend (email), Supabase (PostgreSQL + RLS), GitHub GraphQL API, Google Gemini API |
| **Deployment & CI** | Vercel, GitHub Actions |

---

## Selected Projects

| Project | Stack | Links |
|---|---|---|
| **ChestAI Diagnostics** | PyTorch, FastAPI, React | [Code](https://github.com/vranasinghe/ChestAI_Diagnostics) · [Live](https://chest-ai-diagnostics.vercel.app) |
| **Multi-Tenant AI Support Platform (RAG)** | Next.js, FastAPI, PostgreSQL, pgvector, Redis, Celery | [Code](https://github.com/vranasinghe/Multi-Tenant-AI-Customer-Support-Platform-with-RAG) · [Demo](https://youtu.be/UW0GiOQAywc) |
| **Aura Space — Real Estate Platform** | React, Vite, Tailwind CSS, Supabase | [Code](https://github.com/vranasinghe/Real-state-project) · [Live](https://real-state-project-gamma.vercel.app) |
| **Bright Future — Student Awards Voting** | Spring Boot, React, Vite, Docker | [Code](https://github.com/vranasinghe/web-voting-system) · [Live](https://web-voting-system.vercel.app/) |
| **Poth Library App** | React Native, Expo, Node.js, MongoDB | [Live](https://poth-collective-frontend.vercel.app/) |
| **DengueRisk — Outbreak Prediction** | Python, Scikit-learn, GeoPandas, Folium | [Live](https://macromaster101.github.io/DengueRisk/dashboard/) |
| **CommerceLens — E-Commerce BI** | Python, SQL Server, SSIS, Power BI | [Demo](https://www.youtube.com/watch?v=fqMp3b7j_TQ) |

Browse the full collection at [venuja.online/#projects](https://www.venuja.online/#projects).

---

## Getting Started

### Prerequisites

- **Node.js 20.19+** (recommended for the pinned `pdfjs-dist` release)
- **npm**
- **Git**

### Local Setup

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/vranasinghe/portfolio.git
   cd portfolio
   npm ci
   ```

2. **Create your local environment file:**
   ```bash
   # macOS / Linux
   cp .env.example .env.local
   ```
   ```powershell
   # Windows PowerShell
   Copy-Item .env.example .env.local
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser. To run on a custom port:
   ```bash
   npm run dev -- --port 3005
   ```

4. **Preview a production build locally:**
   ```bash
   npm run build
   npm run start
   ```

> **Note:** The application runs cleanly without external API credentials. Vee falls back to scripted responses and bundled reviews display automatically; live email delivery, GitHub activity, Supabase-backed reviews, and admin tools activate once configured.

---

## Environment Configuration

Use [`.env.example`](.env.example) as the authoritative reference. Store local secrets in `.env.local` (never committed to Git) and production secrets in your hosting provider's environment settings.

Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Keep all API keys, signing secrets, and admin credentials strictly server-side.

| Variable | Scope | Purpose | Notes |
|---|---|---|---|
| `RESEND_API_KEY` | Server | Contact, review, and letter emails | Required for email delivery |
| `CONTACT_TO_EMAIL` | Server | Inbox receiving contact messages | Required for the contact form |
| `CONTACT_FROM_EMAIL` | Server | Sender address for contact emails | Optional; use a Resend-verified domain in production |
| `LETTER_FROM_EMAIL` | Server | Sender for admin PDF letters | Optional; falls back to `CONTACT_FROM_EMAIL` |
| `LETTER_REPLY_TO_EMAIL` | Server | Reply-To for admin PDF letters | Optional; falls back to `CONTACT_TO_EMAIL` |
| `SUPABASE_URL` | Server | Client review storage | Supabase project URL |
| `SUPABASE_SECRET_KEY` | Server | Client review storage | `sb_secret_...` key (`SUPABASE_SERVICE_ROLE_KEY` also supported) |
| `REVIEW_INVITE_SECRET` | Server | Signs invite links & admin sessions | At least 32 random characters |
| `ADMIN_PASSWORD` | Server | Protects `/admin/*` pages & APIs | Use a strong, unique password |
| `GITHUB_TOKEN` | Server | GitHub contribution calendar | Must have read access for GraphQL contributions |
| `GITHUB_USERNAME` | Server | GitHub profile to query | Defaults to `vranasinghe` |
| `GEMINI_API_KEY` | Server | Vee assistant topic matching | Optional; falls back to scripted responses |
| `GEMINI_MODEL` | Server | Gemini model identifier | Optional; defaults to `gemini-flash-latest` |
| `NEXT_PUBLIC_SHOW_REVIEWS` | Public | Toggle Reviews section | Set to `false` to hide |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public | WhatsApp contact link | Optional; international format without spaces or dashes |

Generate a secure `REVIEW_INVITE_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Scripts & CI/CD

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run TypeScript static type checking (`tsc --noEmit`) |
| `npm test` | Run regression checks (`check-hierarchy`, `check-phase01`, `check-resume`, `check-letters`) with external services mocked |

### Continuous Integration

The [GitHub Actions workflow](.github/workflows/ci.yml) runs automatically on every push and pull request targeting `main`, executing `npm ci`, `npm test`, `npm run typecheck`, and `npm run build` on Node.js 20.

---

## Repository Structure

```text
portfolio/
├── app/                   # Next.js App Router pages, metadata, and API routes
│   ├── admin/             # Protected admin console (reviews, invite links, letters)
│   ├── api/               # Contact, Vee, GitHub activity, reviews, and admin endpoints
│   └── review/            # Single-use client review submission page
├── components/            # UI sections, 3D hero, GitHub skyline, Vee widget, admin UI
├── data/                  # Portfolio content (portfolio.ts), skill logos, bundled reviews
├── lib/                   # Auth sessions, signed tokens, email templates, PDF/DOCX engine, rate limits
├── public/                # Static imagery, project previews, icons, and résumé
├── scripts/               # Automated regression and verification scripts
├── supabase/              # PostgreSQL schema and RLS policies for reviews
├── docs/                  # Implementation notes and admin documentation
└── .github/workflows/     # CI/CD pipeline configuration
```

To update profile copy, skills, projects, experience, education, certifications, or achievements, edit [`data/portfolio.ts`](data/portfolio.ts). Additional skill icons are maintained in [`data/skillLogos.ts`](data/skillLogos.ts), and bundled fallback reviews live in [`data/approvedReviews.json`](data/approvedReviews.json).

---

## API Reference

| Endpoint | Method(s) | Auth | Description |
|---|---|---|---|
| `/api/contact` | `POST` | Public (rate-limited) | Validates and sends contact form messages + visitor confirmation via Resend |
| `/api/contact/preview` | `GET` | Dev / Admin | Renders HTML preview of contact email templates |
| `/api/vee` | `POST` | Public | Answers portfolio questions using local knowledge and optional Gemini matching |
| `/api/github-activity` | `GET` | Public (cached 1h) | Fetches yearly GitHub contribution calendar via GraphQL |
| `/api/reviews` | `GET`, `POST` | Public / Signed Invite | Lists published reviews (`GET`) or submits a review with a valid invite token (`POST`) |
| `/api/admin/login` | `POST` | Admin Password | Authenticates and issues a signed admin session cookie |
| `/api/admin/logout` | `POST` | Admin Session | Clears the admin session cookie |
| `/api/admin/review-invite` | `POST` | Admin Session | Generates a single-use signed client review invitation link |
| `/api/admin/reviews` | `GET`, `DELETE` | Admin Session | Lists and moderates stored client reviews |
| `/api/admin/letters` | `POST` | Admin Session | Generates in-memory VKR letterhead PDF or Word (`.docx`) documents |
| `/api/admin/letters/send` | `POST` | Admin Session | Emails a generated PDF letter attachment via Resend |
| `/api/admin/letters/worker` | `GET` | Admin Session | Serves the pinned PDF.js worker for live browser previews |

---

## Admin Workflows

### Client Review Management

1. **Database setup:** Create a Supabase project and execute [`supabase/reviews.sql`](supabase/reviews.sql) in the SQL Editor. The schema enables Row Level Security so only server-side requests using `SUPABASE_SECRET_KEY` can access the table.
2. **Environment:** Configure `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `REVIEW_INVITE_SECRET`, and `ADMIN_PASSWORD`.
3. **Generate invites:** Sign in at `/admin/review-link` to mint a single-use invitation link and send it to your client. Submitted reviews publish immediately and expire the invite token.
4. **Moderation:** Manage published entries at `/admin/reviews` (or set `status` to `hidden` in Supabase to unpublish without deleting).

> **Operational notes:** Rotating `REVIEW_INVITE_SECRET` invalidates active admin sessions and outstanding invitation links. Per-process rate limits should be paired with hosting-level limits in multi-instance deployments.

### Admin Letter Studio

Navigate to `/admin/letters` to format correspondence onto the VKR letterhead template with live PDF.js previews, PDF/Word downloads, Resend PDF email delivery, and WhatsApp sharing. Full setup and operational details are documented in [`docs/admin-letters.md`](docs/admin-letters.md).

---

## Contact

For Data Science / AI internship opportunities, collaborations, or inquiries:

- **Website:** [venuja.online](https://www.venuja.online)
- **Email:** [venujaranasinghe26@gmail.com](mailto:venujaranasinghe26@gmail.com)
- **LinkedIn:** [Venuja Ranasinghe](https://www.linkedin.com/in/venuja-ranasinghe-522a63423/)
- **GitHub:** [@vranasinghe](https://github.com/vranasinghe)
- **Instagram:** [@venujaranasinghe](https://instagram.com/venujaranasinghe)

---

## License

Copyright © 2026 **Venuja Ranasinghe**. All Rights Reserved.

This repository is publicly visible for viewing and evaluation purposes only. Reuse, modification, redistribution, or redeployment requires prior written permission. Third-party dependencies and assets remain subject to their respective licenses. See [`LICENSE`](LICENSE) for full terms.
