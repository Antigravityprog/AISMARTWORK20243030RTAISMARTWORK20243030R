# QA Checklist — M1 Final Verification

**Environment**: Windows · Node.js `v26.14.0` · npm `11.21.3` · Vite `v6.4.6` · Local URL `http://localhost:5173/`

## Legend
- **Implemented**: Built in source code
- **Tested and Passed**: Verified via actual execution in this session
- **Tested and Failed**: Failed during execution (none unresolved)
- **Not Verified**: Implemented in code, not yet verified interactively in Chrome
- **Blocked**: Blocked by missing environment capability (`chrome_devtools` MCP unavailable)
- **Planned for M2 or Later**: Deferred beyond M1

---

## 1. Build, Server & Data Integrity (Tested and Passed)

- [x] **Tested and Passed**: `npm.cmd install` succeeded with 0 vulnerabilities (`package-lock.json` intact).
- [x] **Tested and Passed**: `npm.cmd run build` (`vite build`) succeeded after final edits.
- [x] **Tested and Passed**: `http://localhost:5173/` and `/ebook/index.html`, `/ebook/motion.html` return HTTP `200`.
- [x] **Tested and Passed**: All 11 files in `/resources/coupang-lastmile/` return HTTP `200` and match exact byte sizes on disk (`coupang_delay_churn_summary.csv` size mismatch `344 -> 509` caught and fixed).
- [x] **Tested and Passed**: `getPublicResources(INITIAL_RESOURCES)` returns 11 `public` items and excludes 1 `private` item (`internal_presentation_draft.docx`).
- [x] **Tested and Passed**: `parseCsvText()` parses `coupang_delay_churn_summary.csv` (6 rows) and `getPreviewCapability()` accurately maps preview vs. download-only formats.
- [x] **Tested and Passed**: No student ID or real personal email exposed (`studentId` and `email` are explicit placeholders; `ebook/content.js` `author`/`student_id` are empty).

---

## 2. Browser UI QA (Status: **BLOCKED / NOT VERIFIED**)

> **Reason**: `chrome_devtools` MCP automation server is not available in this session. Do NOT treat any item below as passed until manually tested in Chrome.

### Reproducible Manual QA Instructions
1. Ensure dev server is running (`cd c:\Users\HALLYM\Desktop\Antigravity\portfolio; npm.cmd run dev -- --port 5173`).
2. Open Google Chrome and open DevTools (`F12` -> **Console** and **Network** tabs).
3. Visit `http://localhost:5173/` and test each item below, then switch Chrome DevTools Device Toolbar to `390x844` (Mobile) and visit `http://localhost:5173/#/admin`.

### Checklist Items

- [ ] **NOT VERIFIED (Blocked — no Chrome MCP)**: `/` loads cleanly with 0 Console errors and 0 failed Network requests (`V1`–`V5`, `infographic`, `poster.jpg`, `motion_effect_analysis.mp4`).
- [ ] **NOT VERIFIED (Blocked)**: Desktop (`1280x800`) and Mobile (`390x844`) responsive layouts render without horizontal overflow; mobile hamburger drawer opens/closes via button and `Escape`.
- [ ] **NOT VERIFIED (Blocked)**: Header navigation links (`Home`, `About`, `Projects`, `Research`, `Motion`, `Gallery`, `Archive`, `Contact`) scroll smoothly; NO Admin link appears anywhere in public UI.
- [ ] **NOT VERIFIED (Blocked)**: `KO / EN` toggle translates all sections, modals, and file-resource labels cleanly.
- [ ] **NOT VERIFIED (Blocked)**: `Light / Dark` theme toggle switches `[data-theme]` cleanly and persists on reload with readable contrast.
- [ ] **NOT VERIFIED (Blocked)**: BGM toggle (`BGM` -> `ON`) starts Web Audio ambient sound only on click, volume slider adjusts gain, and toggle stops audio cleanly.
- [ ] **NOT VERIFIED (Blocked)**: Projects category filter tabs work; clicking "상세 및 자료 보기 / View Details & Files" opens `ProjectDetailModal` with attached public resources and working `/ebook/index.html` link.
- [ ] **NOT VERIFIED (Blocked)**: Motion section plays `motion_effect_analysis.mp4`, opens `/ebook/motion.html`, and clearly shows unavailable state for unuploaded slots.
- [ ] **NOT VERIFIED (Blocked)**: Gallery category filters (`All`, `Charts`, `Infographic`, `Poster`) and `LightboxModal` (`Prev`, `Next`, `Esc`) work.
- [ ] **NOT VERIFIED (Blocked)**: Archive search, folder filter, file-type filter, and sorting (`Newest`, `Name`, `Size`) work; `internal_presentation_draft.docx` (`private`) NEVER appears in public Archive; `coupang_delay_churn_summary.csv` clearly displays the `Derived Summary` badge.
- [ ] **NOT VERIFIED (Blocked)**: File previews & downloads:
  - Image (`V1.png`, `coupang_delivery_infographic.png`) previews & downloads
  - Video (`motion_effect_analysis.mp4`) plays & downloads
  - CSV (`coupang_delay_churn_summary.csv`) renders parsed HTML table & downloads
  - Code/Text (`reanalysis.py`, `README.txt`) renders code viewer with working Copy button & downloads
  - PDF / Audio / Notebook `.ipynb` previews (testable via local draft upload in `/#/admin`)
- [ ] **NOT VERIFIED (Blocked)**: Contact copy-to-clipboard buttons show feedback and `mailto:` form opens local mail client.
- [ ] **NOT VERIFIED (Blocked)**: `/#/admin` displays the static-storage boundary warning, displays `internal_presentation_draft.docx` with a `Private` badge, supports local file upload, file replace, metadata edit, visibility toggle, delete, JSON manifest export, and returns cleanly to `/`.

---

## 3. Planned for M2 or Later (Requirement Gaps)

- [ ] **Planned M2/M3**: Dedicated `Activities`, `Skills`, `Achievements`, and `Blog / Journal` sections.
- [ ] **Planned M2**: Admin overview statistics dashboard (resource totals, public/private counts, storage byte totals, per-project chart).
- [ ] **Planned M2**: Supabase Auth + Supabase Storage RLS integration.
