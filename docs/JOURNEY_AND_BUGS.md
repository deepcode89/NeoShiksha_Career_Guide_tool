# 🐛 Journey & Bugs — Neo Shiksha Career Guide

This document chronicles the critical bugs encountered during the MVP build and their root cause analyses. These are non-trivial, production-relevant issues worth studying.

---

## Bug 1: Tailwind CSS Oxide Native Binding Crash

**Symptom:** `npm run dev` crashed immediately with:
```
Error: Cannot find native binding.
@tailwindcss/oxide-win32-x64-msvc
```

**Context:** Node.js was upgraded from v16 → v24.13.1 LTS. A fresh `npm install` was run, but the `.next` build cache was not cleared.

**Root Cause:** The `.next` directory contained pre-compiled Turbopack artifacts built against Node v16's ABI (Application Binary Interface). When Node v24 tried to load these cached native modules, the ABI mismatch caused the binding lookup to fail. The native `.node` binary for `@tailwindcss/oxide` was present in `node_modules` (correctly rebuilt by npm), but Turbopack's module resolution was pointing to the stale cached version.

**Fix:**
```bash
# Delete the stale build cache
rm -rf .next
# Restart dev server — Turbopack rebuilds cleanly against Node v24
npm run dev
```

**Lesson:** Always clear `.next` after a major Node.js version upgrade.

---

## Bug 2: Environment Variables Silently Undefined (UTF-16 BOM)

**Symptom:** App crashed on startup with:
```
Your project's URL and Key are required to create a Supabase client!
```
Despite `.env.local` containing the correct values.

**Root Cause:** The IDE saved `.env.local` in **UTF-16 LE encoding with a BOM** (Byte Order Mark: `FF FE`). Next.js uses `dotenv` internally, which expects UTF-8. The BOM prepended invisible characters to the first variable name, making `NEXT_PUBLIC_SUPABASE_URL` parse as `\xFF\xFENEXT_PUBLIC_SUPABASE_URL` — which doesn't match any lookup.

**Fix:**
1. Deleted the broken `.env.local`
2. Created a standard `.env` file ensuring UTF-8 encoding
3. Verified with `node -e "console.log(require('fs').readFileSync('.env')[0])"` — should NOT output `255` (0xFF)

**Lesson:** On Windows, always verify `.env` file encoding. Some editors (especially IDE-integrated ones) default to UTF-16.

---

## Bug 3: PDFKit 500 Error — ENOENT in Turbopack

**Symptom:** Clicking "Export PDF" returned `{"error":"Internal Server Error"}`. Terminal showed `errno: -4058` (ENOENT).

**Root Cause:** `pdfkit` internally uses `fs.readFileSync()` to load `.afm` font metric files from its package directory (`node_modules/pdfkit/js/data/`). When **Turbopack bundles** `pdfkit`, those relative `fs` paths can't resolve because the bundled output doesn't preserve the original `node_modules` directory structure. The font files physically don't exist at the paths the bundled code expects.

**Key Evidence:** Running `pdfkit` directly via `node -e "..."` (outside of Turbopack) worked perfectly — confirming the issue was bundler-specific.

**Fix:** Added to `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  serverExternalPackages: ['pdfkit'],
};
```
This tells Turbopack to **not bundle** `pdfkit` — leaving it as a native `require()` call that resolves against the real `node_modules` at runtime.

**Lesson:** Any Node.js library that uses `fs` to read files relative to its own package directory will break when bundled. Use `serverExternalPackages` to exclude it.

---

## Bug 4: Assessment "Next Question" Button Unresponsive

**Symptom:** Clicking "Next Question" on the Aptitude Test (and all other tests) did nothing. The question never advanced.

**Root Cause:** Two bugs in the state management:

1. **Reading vs Writing different fields:** `AptitudeTest` read from `state.currentStep` (a top-level number) but wrote via `setAnswer('currentStep', value)` — which stores data in `state.answers['currentStep']` (a nested map). These are completely different fields. The step counter never incremented.

2. **`setType()` wiped all answers:** When transitioning between modules (e.g., aptitude → riasec), `setType()` reset to `initialState`, which includes `answers: {}`. This erased all previously collected answers before the final submission.

**Fix:**
- Rewrote all 5 test components to use `nextStep()` / `prevStep()` from the context (which correctly modify `state.currentStep`)
- Changed `setType()` to preserve `answers`: `setState(prev => ({ ...prev, type, currentStep: 0 }))`

---

## Bug 5: The "Ghost Download" — PDF Downloads to Nowhere

**Symptom:** Clicking "Export PDF" showed activity in the browser's download history, but:
- No file appeared in the Downloads folder
- The download entry couldn't be opened
- The file had a UUID name with no `.pdf` extension

**Root Cause (Multi-layered):**

### Layer 1: Next.js Router Interception
The `<a href="/api/export?id=..." download>` tag was being intercepted by the **Next.js App Router's client-side navigation**. Because the link was same-origin, the router captured the click, made a `fetch` request with `sec-fetch-dest: empty` (not `document`), and tried to interpret the binary PDF response as a React page transition. The binary data was consumed by the router and discarded — never reaching the browser's native download manager.

**Evidence:** The `Vary` response header contained Next.js routing headers (`rsc`, `next-router-prefetch`, `next-router-state-tree`), confirming router involvement.

**Fix:** Replaced the `<a>` tag with a dedicated **client component** (`DownloadPDFButton.tsx`) that:
1. Calls `fetch('/api/export?id=...')` explicitly (bypasses router)
2. Converts response to `Blob` via `response.blob()`
3. Creates a temporary URL via `URL.createObjectURL(blob)`
4. Programmatically creates a hidden `<a>` element with `download="Neo_Shiksha_Career_Report.pdf"` and `.click()`s it
5. Cleans up with `URL.revokeObjectURL()`

### Layer 2: IDE Preview Browser (Playwright)
Even after the code fix, the download appeared "broken" when tested in the IDE's built-in preview browser. This is because the preview browser is powered by **Playwright**, which automatically intercepts all downloads, strips filenames/extensions, and redirects files to a hidden temp directory (`AppData/Local/Temp/playwright-artifacts-...`).

**Resolution:** Testing in a real desktop browser (Chrome) confirmed the download worked perfectly with the correct filename and extension.

**Lesson:** Never trust the IDE's embedded browser for testing file system operations (downloads, uploads, clipboard). Always verify in a real external browser.

---

## Summary Table

| Bug | Root Cause | Fix | Severity |
|-----|-----------|-----|----------|
| Tailwind Oxide crash | Stale `.next` cache after Node upgrade | Delete `.next` | 🔴 Blocker |
| Env vars undefined | UTF-16 BOM encoding on `.env.local` | Recreate as UTF-8 `.env` | 🔴 Blocker |
| PDFKit ENOENT | Turbopack bundles `fs.readFileSync` paths | `serverExternalPackages` | 🔴 Blocker |
| Next Question frozen | `setAnswer` ≠ `state.currentStep` | Use `nextStep()` from context | 🔴 Blocker |
| Ghost PDF download | Next.js router + Playwright interception | Client-side Blob download | 🟡 Major |
