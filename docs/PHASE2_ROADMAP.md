# 🚀 Phase 2 Roadmap — Neo Shiksha Career Guide

## Vision
Transform the MVP from a functional assessment tool into a **visually stunning, data-rich career guidance platform** worthy of a portfolio showcase — inspired by NotebookLM-style presentations and modern SaaS dashboards.

---

## 🎯 Planned Features

### 1. Vercel Deployment
- [ ] Deploy to Vercel with environment variables configured
- [ ] Set up custom domain (if available)
- [ ] Configure Supabase production project with separate credentials
- [ ] Add Vercel Analytics for usage tracking

### 2. NotebookLM-Style Infographic Report
Replace the plain-text AI summary with a **colorful, visual report** featuring:
- [ ] Hero card with personality type badge and avatar
- [ ] Animated radial/donut charts for RIASEC scores
- [ ] Gradient progress bars for aptitude metrics
- [ ] Career match cards with visual score indicators

### 3. Parameter Rankings (Out of 10)
- [ ] Display each assessment dimension as a **score out of 10** with animated fill bars
- [ ] Categories: Logical Reasoning, Numerical Ability, Verbal Aptitude, Creative Thinking
- [ ] RIASEC hex chart (radar/spider chart) showing all 6 dimensions
- [ ] MBTI type breakdown with percentage confidence per axis (E/I, S/N, T/F, J/P)

### 4. Interactive Charts & Data Visualization
- [ ] Integrate **Recharts** or **Chart.js** for interactive data viz
- [ ] Career match comparison bar chart (side-by-side top careers)
- [ ] Automation risk timeline visualization (10-year projection)
- [ ] Budget feasibility scatter plot
- [ ] Animated transitions between chart views

### 5. Confetti Completion Animation
- [ ] Trigger a **confetti explosion** (via `canvas-confetti` or `react-confetti`) when:
  - Assessment submission completes successfully
  - AI analysis finishes generating
- [ ] Smooth transition from "Generating your report..." loading state to the celebration

### 6. Enhanced PDF Report
- [ ] Embed charts as images in the PDF (server-side rendering with `canvas`)
- [ ] Add branded cover page with user name and date
- [ ] Include RIASEC radar chart visualization
- [ ] Add page numbers and professional typography
- [ ] Color-coded sections matching the web UI theme

### 7. UX Polish
- [ ] Smooth page transitions between assessment modules (Framer Motion)
- [ ] Skeleton loading states for dashboard cards
- [ ] Toast notifications for success/error states (instead of `alert()`)
- [ ] Progress persistence — save answers to localStorage so refreshing doesn't lose progress
- [ ] "Are you sure?" confirmation before leaving an in-progress assessment

### 8. Additional Assessment Modules (Future)
- [ ] Learning Style assessment (Visual/Auditory/Kinesthetic)
- [ ] Emotional Intelligence (EQ) assessment
- [ ] Multiple Intelligences (Gardner's theory)
- [ ] Aptitude sub-categories (Spatial, Mechanical, Abstract Reasoning)

---

## 📊 Priority Matrix

| Feature | Impact | Effort | Priority |
|---------|--------|--------|----------|
| Vercel Deployment | 🟢 High | 🟢 Low | **P0** |
| Confetti Animation | 🟡 Medium | 🟢 Low | **P1** |
| Parameter Rankings (out of 10) | 🟢 High | 🟡 Medium | **P1** |
| Interactive Charts | 🟢 High | 🟡 Medium | **P1** |
| NotebookLM Infographics | 🟢 High | 🔴 High | **P2** |
| Enhanced PDF | 🟡 Medium | 🔴 High | **P2** |
| UX Polish (transitions, toasts) | 🟡 Medium | 🟡 Medium | **P2** |
| Additional Assessments | 🟡 Medium | 🔴 High | **P3** |

---

## 🛠️ Tech Additions for Phase 2

| Package | Purpose |
|---------|---------|
| `recharts` or `chart.js` | Interactive data visualizations |
| `canvas-confetti` | Celebration animations |
| `framer-motion` | Page transitions (already installed) |
| `react-hot-toast` or `sonner` | Toast notifications |
| `sharp` + `canvas` | Server-side chart rendering for PDF |

---

*This roadmap will be updated as Phase 2 development progresses.*
