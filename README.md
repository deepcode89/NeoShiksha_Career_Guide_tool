<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3ECF8E?style=for-the-badge&logo=supabase" />
  <img src="https://img.shields.io/badge/Gemini%20AI-2.0%20Flash-4285F4?style=for-the-badge&logo=google" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss" />
  <img src="https://img.shields.io/badge/PDFKit-Report%20Gen-red?style=for-the-badge" />
</p>

# 🎓 Neo Shiksha — AI-Powered Career Guide

**Neo Shiksha** is a comprehensive, AI-driven psychometric career guidance tool built for Indian students. It administers a 5-stage assessment (Aptitude, RIASEC Interests, MBTI Personality, Socio-Economic Factors, and Value System), feeds all responses into **Google Gemini 2.0 Flash**, and generates a personalized career report with match scores, automation risk analysis, and budget feasibility — downloadable as a professional PDF.

---

## ✨ Key Features

- **5-Stage Psychometric Assessment** — Aptitude, RIASEC, MBTI, Socio-Economic, and Value System modules
- **AI-Powered Analysis** — Personalized career recommendations via Google Gemini 2.0 Flash
- **PDF Report Export** — Professional, branded PDF generated server-side with PDFKit
- **Client-Side Blob Download** — Bypasses Next.js router interception for reliable OS-level file saves
- **Secure Auth** — Supabase email/password authentication with Row-Level Security (RLS)
- **Dark Theme UI** — Premium dark interface with `#e67e22` brand accent throughout
- **Responsive Design** — Works seamlessly on desktop and mobile

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | Next.js (App Router + Turbopack) | 15.x |
| **Runtime** | Node.js | 24.x LTS |
| **Auth & Database** | Supabase (PostgreSQL + Auth) | Latest |
| **AI Engine** | Google Gemini (`@google/genai`) | 2.0 Flash |
| **Styling** | Tailwind CSS (Oxide engine) | v4 |
| **PDF Generation** | PDFKit | Latest |
| **Language** | TypeScript | 5.x |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ v24.x LTS
- **npm** ≥ v11.x
- A [Supabase](https://supabase.com) project (free tier works)
- A [Google AI Studio](https://aistudio.google.com) API key for Gemini

### 1. Clone & Install

```bash
git clone https://github.com/deepcode89/NeoShiksha_Career_Guide_tool.git
cd NeoShiksha_Career_Guide_tool
npm install
```

### 2. Configure Environment

Create a `.env` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
GEMINI_API_KEY=your-gemini-api-key-here
```

> ⚠️ **Important:** Save the `.env` file in **UTF-8 encoding** (not UTF-16). Some IDEs default to UTF-16 on Windows, which causes env vars to be silently unreadable.

### 3. Set Up the Database

Run the migration SQL in your Supabase SQL Editor:

```bash
# Located at: supabase/migrations/01_init.sql
```

This creates the `profiles` and `assessments` tables with Row-Level Security policies.

### 4. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
neo-shiksha-career-guide/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Login & Register pages
│   │   ├── api/
│   │   │   ├── analyze/     # POST: Gemini AI analysis endpoint
│   │   │   └── export/      # GET: PDF generation & download
│   │   ├── assessment/      # 5-stage assessment flow
│   │   │   └── components/  # AptitudeTest, RIASECTest, MBTITest, etc.
│   │   └── dashboard/       # User dashboard with historical reports
│   ├── components/
│   │   ├── forms/           # QuestionCard shared component
│   │   └── DownloadPDFButton.tsx  # Client-side blob download
│   ├── lib/
│   │   ├── AssessmentContext.tsx   # React context for assessment state
│   │   ├── gemini.ts              # Gemini AI client & prompt
│   │   ├── pdf.ts                 # PDFKit report generator
│   │   └── supabase/              # Supabase client helpers
│   └── types/               # TypeScript type definitions
├── supabase/migrations/     # Database schema SQL
├── docs/                    # Architecture & debugging docs
├── next.config.ts           # Next.js config (serverExternalPackages)
└── .env                     # Environment variables (git-ignored)
```

---

## 📖 Documentation

| Document | Description |
|----------|-------------|
| [Architecture](docs/ARCHITECTURE.md) | End-to-end system flow diagram |
| [Journey & Bugs](docs/JOURNEY_AND_BUGS.md) | Critical bugs encountered and resolved |
| [Phase 2 Roadmap](docs/PHASE2_ROADMAP.md) | Upcoming features and enhancements |

---

## 📄 License

This project is for educational and portfolio purposes.

---

<p align="center">
  Built with ☕ and 🧠 during a marathon debugging session.
</p>
