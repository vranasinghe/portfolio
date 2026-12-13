<div align="center">

# Venuja Ranasinghe — Portfolio

**Data Science & AI · Full-Stack Development · Applied Machine Learning**

Personal portfolio of Venuja Ranasinghe, a Data Science & AI undergraduate at SLIIT.

[![CI](https://github.com/vranasinghe/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/vranasinghe/portfolio/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[**Live site**](https://www.venuja.online) · [**LinkedIn**](https://www.linkedin.com/in/venuja-ranasinghe-522a63423/) · [**GitHub**](https://github.com/vranasinghe) · [**Email**](mailto:venujaranasinghe26@gmail.com)

</div>

## Overview

A personal portfolio showcasing projects across machine learning, data analytics, web and mobile development, and interface design. Built with Next.js, React, and TypeScript, the application combines an interactive 3D introduction with a project gallery, GitHub contribution activity, client reviews, and a portfolio assistant.

The repository includes the frontend experience and server-side integrations for contact email delivery, review management, and portfolio questions.

**Currently seeking a Data Science internship.**

## Contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Selected projects](#selected-projects)
- [Local development](#local-development)
- [Configuration](#configuration)
- [Development commands](#development-commands)
- [Repository structure](#repository-structure)
- [API reference](#api-reference)
- [Client review management](#client-review-management)
- [Admin letters](#admin-letters)
- [Contact](#contact)
- [License](#license)

## Features

- **Interactive introduction:** Spline 3D character, animated network background, and typewriter text.
- **Project showcase:** Featured work and a filterable gallery spanning AI, data, web, mobile, and design.
- **Portfolio assistant:** Vee answers questions using the portfolio's own content, with optional Gemini topic matching and scripted fallback responses.
- **Contact workflow:** Resend delivers an owner notification and attempts a branded confirmation to the sender. Both emails share a reference; replies go to the appropriate address.
- **Client reviews:** Single-use invitation links, Supabase storage, and password-protected administration.
- **GitHub activity:** Contribution data retrieved through GitHub GraphQL and cached for one hour, with flat and 3D views.
- **Admin letters:** A password-protected workspace for generating PDF and editable Word letters, with email and device-sharing options.
- **Responsive interface:** Mobile-first layouts, keyboard navigation, and support for reduced-motion preferences.

## Technology stack

| Area | Technology |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling and motion | Tailwind CSS, Framer Motion |
| 3D | Spline, Three.js, React Three Fiber |
| Services | Resend (email), Supabase (reviews), GitHub GraphQL, Google Gemini |
| Document generation | pdf-lib, PDF.js, PizZip |
| Delivery | Vercel, GitHub Actions |

## Selected projects

| Project | Built with | Links |
|---|---|---|
| **ChestAI Diagnostics** | PyTorch, FastAPI, React | [Code](https://github.com/vranasinghe/ChestAI_Diagnostics) · [Live](https://chest-ai-diagnostics.vercel.app) |
| **Multi-Tenant AI Support Platform (RAG)** | Next.js, FastAPI, PostgreSQL, pgvector | [Code](https://github.com/vranasinghe/Multi-Tenant-AI-Customer-Support-Platform-with-RAG) · [Demo](https://youtu.be/UW0GiOQAywc) |
| **DengueRisk** | Python, Scikit-learn, GeoPandas | [Live](https://macromaster101.github.io/DengueRisk/dashboard/) |
| **CommerceLens** | Python, SQL Server, SSIS, Power BI | [Demo](https://www.youtube.com/watch?v=fqMp3b7j_TQ) |
| **Aura Space** | React, Vite, Supabase | [Code](https://github.com/vranasinghe/Real-state-project) · [Live](https://real-state-project-gamma.vercel.app) |
| **Bright Future Voting Platform** | Spring Boot, React, Docker | [Code](https://github.com/vranasinghe/web-voting-system) · [Live](https://web-voting-system.vercel.app/) |
| **Tide & Trail** | Travel website design concept | [Live](https://next-site-x9tw.vercel.app/) |
| **Fruvella** | Beverage design study, Three.js | [Live](https://fruvella-ui-design-02.vercel.app/) |

Explore the complete project collection on the [live portfolio](https://www.venuja.online/#projects).

## Local development

### Prerequisites

- Node.js 20.19 or later, required by the pinned PDF.js release
- npm
- Git

### Installation

```bash
git clone https://github.com/vranasinghe/portfolio.git
cd portfolio
npm ci
```

Create a local configuration file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Start the development server:

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). To use port 3005:

```bash
npm run dev -- --port 3005
```

The public portfolio can run without service credentials. Vee uses scripted responses, while email delivery, live GitHub activity, and database-backed reviews require the corresponding configuration below. The admin workspace also requires its password and signing secret.

## Configuration

Use [`.env.example`](.env.example) as the configuration reference. Set local values in `.env.local` and deployment values in the hosting provider's environment settings. Keep credentials out of version control.

### Environment variables

Only `NEXT_PUBLIC_SHOW_REVIEWS` and `NEXT_PUBLIC_WHATSAPP_NUMBER` are intended for the browser. Keep all API keys, signing secrets, and admin credentials server-side.

| Variable | Used for | Notes |
|---|---|---|
| `RESEND_API_KEY` | Contact, review, and letter emails | Required for sending emails |
| `CONTACT_TO_EMAIL` | Inbox that receives messages | Required for the contact form |
| `CONTACT_FROM_EMAIL` | Contact and review sender | Use a Resend-verified domain for production delivery |
| `LETTER_FROM_EMAIL` | Letter sender | Optional; falls back to `CONTACT_FROM_EMAIL` |
| `LETTER_REPLY_TO_EMAIL` | Letter reply address | Optional; falls back to `CONTACT_TO_EMAIL` |
| `SUPABASE_URL` | Review storage | Project URL |
| `SUPABASE_SECRET_KEY` | Review storage | `sb_secret_...` key; `SUPABASE_SERVICE_ROLE_KEY` also works |
| `REVIEW_INVITE_SECRET` | Signing invite links and admin sessions | At least 32 characters |
| `ADMIN_PASSWORD` | Review admin pages | Use a long password |
| `GITHUB_TOKEN` | GitHub activity | Must be able to read contributions through GraphQL |
| `GITHUB_USERNAME` | GitHub activity | Defaults to `vranasinghe` |
| `GEMINI_API_KEY` | Vee | Optional |
| `GEMINI_MODEL` | Vee | Optional; defaults to `gemini-flash-latest` |
| `NEXT_PUBLIC_SHOW_REVIEWS` | Reviews section | Set to `false` to hide it |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp contact link | Optional; international format, without spaces or dashes |

## Development commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm test` | Run the regression checks (external services are mocked) |
| `npm run typecheck` | Type-check with TypeScript |

### Continuous integration

The [GitHub Actions workflow](.github/workflows/ci.yml) runs regression checks, TypeScript validation, and a production build for pull requests targeting `main` and pushes to `main`.

### Production preview

```bash
npm run build
npm run start
```

## Repository structure

```text
app/           Pages and API routes
components/    UI sections and widgets
data/          Portfolio content (portfolio.ts) and bundled reviews
lib/           Helpers: reviews, sessions, email, letters, and request safety
assets/        Private letter template and fonts
public/        Images and résumé
scripts/       Regression checks
supabase/      Database schema for reviews
docs/          Planning and implementation notes
```

Update profile details, skills, projects, experience, education, certifications, and achievements in [`data/portfolio.ts`](data/portfolio.ts). Additional technology logos are defined in [`data/skillLogos.ts`](data/skillLogos.ts); bundled reviews are stored in [`data/approvedReviews.json`](data/approvedReviews.json).

## API reference

| Route | Method | Purpose |
|---|---|---|
| `/api/contact` | `POST` | Send a contact message |
| `/api/reviews` | `GET`, `POST` | List published reviews; submit one with an invite |
| `/api/github-activity` | `GET` | Contribution calendar for a year |
| `/api/vee` | `POST` | Ask the portfolio guide |
| `/api/admin/*` | Various | Admin sessions, review management, and letter generation and delivery |

## Client review management

### Setup

1. Create a Supabase project and run [`supabase/reviews.sql`](supabase/reviews.sql) in its SQL Editor. The schema enables Row Level Security and grants the server role access without exposing the table to public clients.
2. Set the Supabase variables, `REVIEW_INVITE_SECRET` and `ADMIN_PASSWORD`.

### Workflow

1. Sign in at `/admin/review-link` and generate an invitation link.
2. Share the link with the client. A submitted review is published immediately, and each invitation can be used once.
3. Manage published reviews at `/admin/reviews`. To hide a review without deleting it, set its `status` to `hidden` in Supabase.

### Operational notes

- Bundled reviews in `data/approvedReviews.json` appear alongside stored reviews and provide a fallback when Supabase is unavailable.
- Changing `REVIEW_INVITE_SECRET` invalidates existing invitation links and admin sessions.
- Rate limits are maintained per server process. Configure hosting-level limits and provider quotas to control usage across multiple instances.

## Admin letters

Sign in at `/admin` and open `/admin/letters` to turn pasted content into a VKR letter using the supplied template. The private admin tool includes live PDF previews, PDF/Word downloads, email with a PDF attachment, and WhatsApp file sharing with a download-and-attach fallback. See [admin letter setup and usage](docs/admin-letters.md) for email configuration and sharing behavior.

## Contact

For internship opportunities, project collaboration, or questions about this portfolio:

- Email: [venujaranasinghe26@gmail.com](mailto:venujaranasinghe26@gmail.com)
- LinkedIn: [Venuja Ranasinghe](https://www.linkedin.com/in/venuja-ranasinghe-522a63423/)
- GitHub: [@vranasinghe](https://github.com/vranasinghe)
- Instagram: [@venujaranasinghe](https://instagram.com/venujaranasinghe)

## License

Copyright © 2026 Venuja Ranasinghe. **All rights reserved.**

This repository is available for viewing and evaluation. Reuse, modification, redistribution, or deployment requires prior written permission. Third-party dependencies and assets remain subject to their respective licenses. See [LICENSE](LICENSE) for the full terms.
