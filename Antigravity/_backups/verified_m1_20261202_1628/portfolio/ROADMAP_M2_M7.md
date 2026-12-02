# Roadmap: M2 – M7

Preserving the verified M1 static baseline while closing requirement gaps and scaling to authenticated cloud storage.

## Current M1 State Summary
- **Implemented & Build-Passed**: Core 8 sections (`Home`, `About`, `Projects`, `Research`, `Motion`, `Gallery`, `Archive`, `Contact`), reusable File Resource System, KO/EN, Light/Dark, BGM toggle, and isolated `/#/admin` CRUD preparation.
- **Not Verified / Blocked**: Interactive Chrome browser QA (`chrome_devtools` MCP unavailable — see `QA_CHECKLIST.md` for manual verification).
- **Known M1 Gaps Identified in Audit**: Dedicated `Activities`, `Skills`, `Achievements`, `Blog / Journal` sections, and Admin overview statistics panel.

---

## M2 — Browser QA Sign-Off, Missing Core Sections & Supabase Boundary
1. **Complete Chrome Browser QA** (sign off all `NOT VERIFIED` items in `QA_CHECKLIST.md`).
2. **Add Missing Portfolio Sections (Gap Closure)**:
   - `Activities`: Dedicated extracurricular / academic activity log with category tags (extracted cleanly beyond `About` timeline).
   - `Skills`: Categorized technical & analytical skills section (expanding beyond `About` toolchain list).
   - `Achievements`: Structured awards / certifications / scholarships section with explicit editable placeholders (zero fabricated items).
3. **Add Admin Dashboard Statistics**:
   - Overview summary cards inside `/#/admin`: total resources, public vs. private counts, total storage bytes, category breakdown, and per-project counts.
4. **Connect Supabase Auth & Storage**:
   - Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (never `service_role` keys).
   - Enforce Row-Level Security (RLS) for `visibility = 'public'` vs. authenticated admin writes.
   - Wire `SupabaseStorageBoundary` in `src/services/storageBoundary.js`.

## M3 — Blog / Journal & Personalization
- Implement `Blog / Journal` section with structured study notes / retrospectives and search/tag filtering.
- Populate verified personal details (`src/data/profile.js`) and add second completed university project to `src/data/projects.js`.

## M4 — Rich Motion & Audio Deliverables
- Add additional motion reels, storyboards, and properly licensed background music files (`mp3`/`ogg`) with attribution metadata.

## M5 — Advanced Research & Notebook Rendering
- Upgrade `.ipynb` viewer with syntax highlighting and rendered outputs/tables.
- Attach reproducible dataset documentation cards (while clearly separating synthetic/derived data from raw inputs).

## M6 — Git, CI & Netlify Deployment
- Install Git, initialize repository, push to GitHub, and configure Netlify (`Build command: npm run build`, `Publish directory: dist`, `Base directory: portfolio` if repo root is `Antigravity/`).
- Add automated Playwright/browser smoke tests and link integrity checks in CI.

## M7 — Accessibility & Performance Polish
- Full WCAG AA contrast, keyboard navigation, and focus-trap audit across all modals and viewports.
- Media optimization (responsive image srcset, video compression/poster tuning).
