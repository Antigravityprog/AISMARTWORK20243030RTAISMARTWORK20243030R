# Project Status — M1 Final Audit & Handoff

**Last Updated**: 2026-12-02  
**Milestone**: M1 (Recovery, UI Refinement, File Resource System, Admin Preparation) — **M1 Code Complete / Browser QA Blocked & Not Verified**

## Test Environment

- **OS**: Windows
- **Node.js**: `v26.14.0` (LTS, installed via `winget` `OpenJS.NodeJS.LTS`)
- **npm**: `11.21.3` (`npm.cmd`)
- **Build / Framework**: `Vite v6.4.6`, `React 18.3.1`, `React DOM 18.3.1`
- **Dev Server URL**: `http://localhost:5173/` (and `http://localhost:5173/#/admin`)
- **Git**: Not installed in current Windows environment
- **Chrome Browser Automation (`chrome_devtools` MCP)**: Unavailable in this session (`chrome_devtools` tools not exposed)

---

## Status Classification Matrix

### 1. Implemented
- Public sections in M1: `Home`, `About` (`About Me` with inline Timeline & Verified Toolchain), `Projects` (+ `ProjectDetailModal`), `Research`, `Motion`, `Gallery` (+ `LightboxModal`), `Archive`, `Contact`.
- Bilingual `KO / EN` toggle and `Light / Dark` theme toggle (`data-theme` + `localStorage`).
- Responsive sticky header and mobile drawer (`Header.jsx`).
- Click-gated Web Audio ambient BGM toggle + volume slider (`bgmAudio.js`).
- Reusable File Resource System (`FileResourceList`, `FileResourceCard`, `FilePreviewModal`, `fileResourceUtils.js`) supporting Image, Video, Audio, PDF, CSV table, Code/Text, and `.ipynb` cell preview, plus explicit download-only notices (`PPT/PPTX`, `DOC/DOCX`, `XLS/XLSX`, `ZIP`).
- Strict `getPublicResources()` visibility boundary (`visibility === 'public'`).
- Isolated Admin Preparation route (`/#/admin` or `?admin=1`, unlinked from public UI) with local draft upload, replace, delete, metadata edit, visibility toggle, search/filter/sort, and JSON manifest export (`AdminWorkspace.jsx`), plus `storageBoundary.js` for M2 Supabase Auth + Storage.
- Data integrity labeling: `coupang_delay_churn_summary.csv` explicitly marked as **Derived Summary (NOT Raw Dataset)** with verified `509` bytes size.

### 2. Tested and Passed
- `npm.cmd install`: Passed (66 packages, 0 vulnerabilities, `package-lock.json` generated).
- `npm.cmd run build` (`vite build`): Passed (`50 modules`, `dist/index.html`, CSS, JS built cleanly).
- HTTP `200` check on `http://localhost:5173/`: Passed across `/`, `/ebook/index.html`, `/ebook/motion.html`, and all 11 files in `/resources/coupang-lastmile/`.
- Resource & privacy integrity script (`node --input-type=module`): Passed — all 11 public files match exact disk byte sizes (`1617922`, `2864349`, `4391`, `509`, `2646`, `187910`, `147875`, `147570`, `161128`, `140176`, `52439`), `getPublicResources()` excludes `internal_presentation_draft.docx` (`private`), `parseCsvText()` parses 6 CSV rows, and `studentId` / `email` remain explicit placeholders.

### 3. Tested and Failed
- **Fixed during audit**: Prior to final edit, `src/data/resources.js` listed `coupang_delay_churn_summary.csv` as `344` bytes instead of `509` bytes on disk. Fixed to `509` and re-verified.
- **No remaining automated test failures** in build or Node integrity scripts. (Interactive browser checks were blocked rather than failed.)

### 4. Not Verified
- Interactive Chrome UI/DOM rendering, CSS layout, dark/light visual contrast, and zero console/network errors on `/` and `/#/admin`.
- Desktop (`1280x800`) and mobile (`390x844`) responsive visual verification and mobile hamburger drawer behavior.
- Live interactive testing of KO/EN toggle, theme toggle, Project detail modal, Gallery lightbox, in-browser file preview modals (image/video/CSV/code/PDF/audio/notebook), Archive search/filter/sort, BGM playback, and Admin local CRUD/JSON export.

### 5. Blocked
- **Chrome Automated Browser QA**: Blocked because the `chrome_devtools` MCP server tools were not available/connected in this Antigravity session.

### 6. Planned for M2 or Later (Including Requirement Gap Audit)

Audit against the full university-student portfolio specification (`Step 3`):

| Established Requirement | Current M1 State | Gap Classification |
| --- | --- | --- |
| Home, About Me, Projects, Research, Gallery, Archive, Contact (+ Motion) | Implemented | — |
| **Activities** | Only a small timeline inside `About` | **Gap -> Planned M2/M3** (dedicated `Activities` section/filtering) |
| **Skills** | Only a brief `Verified Toolchain` list inside `About` | **Gap -> Planned M2/M3** (dedicated categorized `Skills` section) |
| **Achievements** | Missing (intentionally omitted rather than fabricating awards) | **Gap -> Planned M2/M3** (structured empty/placeholder `Achievements` section) |
| **Blog / Journal** | Missing | **Gap -> Planned M3/M4** (markdown/editorial journal section & reader) |
| **Separate Admin Dashboard & Statistics** | Isolated `/#/admin` file CRUD exists; summary statistics dashboard missing | **Partial Gap -> Planned M2** (admin overview metrics: file counts, public/private split, total size, per-project breakdown) |
| **Persistent Online Storage & Auth** | Static frontend boundary (`storageBoundary.js`) only | **Planned M2** (Supabase Auth + Storage + RLS) |
| **Personalization & Real Bio/Contact** | Explicit placeholders in `src/data/profile.js` | **Pending User Input** |
| **GitHub + Netlify Public Deployment** | `netlify.toml` ready; Git not installed / not deployed yet | **Planned M2+** (deferred per M1 handoff constraint) |

## Known Limitations

- Static React/Vite builds cannot persist uploaded files online; Admin uploads live in browser session `ObjectURL`s only.
- Original raw CSV datasets (`P5_membership_churn.csv`) referenced by `reanalysis.py` were not present in `netlify_site.zip`.
- `npm run build` in the Antigravity Windows sandbox hits `EPERM: realpath`; run builds outside sandbox or directly in standard Windows PowerShell.
