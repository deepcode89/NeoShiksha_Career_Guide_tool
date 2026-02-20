# 🏗️ Architecture — Neo Shiksha Career Guide

## System Overview

Neo Shiksha follows a linear pipeline architecture: **Auth → Assessment → Storage → AI Analysis → PDF Export**.

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER (Client)                        │
│                                                                 │
│  ┌─────────┐    ┌──────────────────┐    ┌──────────────────┐   │
│  │  Login/  │───▶│  5-Stage         │───▶│  Dashboard       │   │
│  │ Register │    │  Assessment Form │    │  (View Reports)  │   │
│  └─────────┘    └────────┬─────────┘    └───────┬──────────┘   │
│                          │                      │               │
│                          │ POST /api/analyze    │ fetch + Blob  │
│                          ▼                      ▼               │
├─────────────────────────────────────────────────────────────────┤
│                     NEXT.JS SERVER (API Routes)                 │
│                                                                 │
│  ┌──────────────────┐              ┌──────────────────────┐     │
│  │ /api/analyze      │              │ /api/export          │     │
│  │                   │              │                      │     │
│  │ 1. Receive answers│              │ 1. Auth check        │     │
│  │ 2. Call Gemini AI │              │ 2. Fetch from Supa   │     │
│  │ 3. Store in Supa  │              │ 3. Generate PDF      │     │
│  │ 4. Redirect       │              │ 4. Stream as binary  │     │
│  └────────┬──────────┘              └──────────┬───────────┘     │
│           │                                    │                │
│           ▼                                    ▼                │
│  ┌─────────────────┐              ┌──────────────────────┐     │
│  │  Google Gemini   │              │  PDFKit              │     │
│  │  2.0 Flash       │              │  (serverExternal)    │     │
│  └─────────────────┘              └──────────────────────┘     │
│           │                                                     │
│           ▼                                                     │
│  ┌──────────────────────────────────────────────────────┐      │
│  │              SUPABASE (PostgreSQL + Auth)             │      │
│  │  ┌────────────┐    ┌─────────────────────────────┐   │      │
│  │  │  profiles   │    │  assessments                 │   │      │
│  │  │  (user_id)  │    │  (user_id, answers,          │   │      │
│  │  │             │    │   ai_analysis, created_at)   │   │      │
│  │  └────────────┘    └─────────────────────────────┘   │      │
│  │              Row-Level Security (RLS) Enabled         │      │
│  └──────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow (Step-by-Step)

### 1. Authentication
- User signs up/logs in via Supabase Auth (email + password)
- `src/middleware.ts` (proxy) validates session cookies on every request
- Unauthenticated users are redirected to `/login`

### 2. Assessment Flow (`AssessmentContext`)
The assessment is managed by a React Context (`src/lib/AssessmentContext.tsx`) with these key properties:

| State Field | Purpose |
|---|---|
| `currentStep` | Tracks question index within current module |
| `type` | Current module: `aptitude` → `riasec` → `mbti` → `socioeconomic` → `values` |
| `answers` | `Record<string, any>` — accumulated answers across ALL modules |
| `isCompleted` | Set after final submission |

**Critical design decision:** `setType()` preserves `answers` when switching modules. Without this, transitioning from aptitude → riasec would wipe aptitude answers.

### 3. AI Analysis (`/api/analyze`)
1. All 5 modules' answers arrive as a single JSON payload
2. A structured prompt is built and sent to **Google Gemini 2.0 Flash** via `@google/genai`
3. Gemini returns structured JSON: `summary`, `aptitudeAnalysis`, `interestAnalysis`, `personalityAnalysis`, `socioEconomicAnalysis`, `futureMarketAnalysis`, and `topCareers[]`
4. Response is stored in the `assessments` table alongside raw answers

### 4. Dashboard
- Server Component fetches assessment history from Supabase
- Renders AI summary + full career recommendations (no truncation)
- "Export PDF" uses a **client component** (`DownloadPDFButton`) to avoid router interception

### 5. PDF Export (`/api/export`)
1. API route fetches assessment from Supabase (with auth + RLS check)
2. `PDFKit` generates a multi-page branded PDF server-side
3. Response is returned as `Uint8Array` with `Content-Disposition: attachment`
4. **Client-side `DownloadPDFButton`** fetches via `fetch()`, converts to `Blob`, creates `URL.createObjectURL()`, and triggers a programmatic `<a>.click()` — bypassing Next.js router entirely

---

## Key Configuration

### `next.config.ts`
```typescript
serverExternalPackages: ['pdfkit']
```
This prevents Turbopack from bundling `pdfkit` (which uses `fs.readFileSync()` for font files). Instead, it remains a native Node.js `require()` at runtime.

### Supabase RLS
All database tables enforce Row-Level Security — users can only read/write their own data. Policies are defined in `supabase/migrations/01_init.sql`.
