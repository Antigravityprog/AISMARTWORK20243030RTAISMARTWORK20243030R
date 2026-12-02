# Academic Portfolio & Project Archive (M1 Baseline)

A university-student academic portfolio and project archive built with **React + Vite + JavaScript + CSS + SVG**, reconstructed from recovered local project artifacts (`ebook/`) and the M1 specification.

## Status Summary

- **Implemented**: 8 M1 public sections (`Home`, `About`, `Projects`, `Research`, `Motion`, `Gallery`, `Archive`, `Contact`), KO/EN bilingual UI, Light/Dark themes, click-gated ambient BGM, reusable `FileResourceList`/`FileResourceCard`/`FilePreviewModal`, strict `public`/`private` filtering, and isolated `/#/admin` local preparation workspace.
- **Tested and Passed**: `npm.cmd install`, `npm.cmd run build` (`vite build`), HTTP `200` checks across `http://localhost:5173/` and all 11 public resources, and Node.js resource/size/visibility integrity checks.
- **Tested and Failed**: None remaining (`coupang_delay_churn_summary.csv` size metadata `344 -> 509` bytes caught and fixed during audit).
- **Not Verified / Blocked**: Interactive Chrome visual & DOM QA (`chrome_devtools` MCP unavailable in this session).
- **Planned for M2 or Later**: Dedicated `Activities`, `Skills`, `Achievements`, `Blog / Journal` sections, Admin overview statistics dashboard, Supabase Auth + Storage RLS, and GitHub/Netlify deployment.

## Workspace Structure

```text
c:\Users\HALLYM\Desktop\Antigravity\
├── Antigravity_M1_Recovery_Completion_Prompt.txt
├── _backups/
│   ├── recovery_20261202_1547/        # Pre-edit recovery baseline backup
│   └── verified_m1_20261202_1628/     # Verified M1 portfolio handoff backup
├── ebook/                             # Recovered original PBL e-book project (untouched)
└── portfolio/                         # Reconstructed React + Vite portfolio project
```

## Reproducible Local Setup & Verification

- **Environment**: Windows, Node.js `v26.14.0` (LTS), npm `11.21.3`.
- **Important PowerShell Notes**:
  - Restart PowerShell/Antigravity after Node.js installation if `node` is not yet in `PATH` (or prepend `C:\Program Files\nodejs`).
  - Use `npm.cmd` if PowerShell execution policy blocks `npm.ps1`.
  - If running inside a restricted sandbox throws `EPERM: realpath`, execute `npm.cmd run build` in standard Windows PowerShell.

```powershell
cd c:\Users\HALLYM\Desktop\Antigravity\portfolio
npm.cmd install
npm.cmd run build
npm.cmd run dev -- --port 5173
```

- **Public Site**: `http://localhost:5173/`
- **Isolated Admin Prep Route** (not linked in public UI): `http://localhost:5173/#/admin`
- **Manual Browser QA Guide**: See [QA_CHECKLIST.md](./QA_CHECKLIST.md).

## Known Limitations

- **No Online Persistence in M1**: Static frontend uploads in `/#/admin` use browser `ObjectURL`s for local session testing only; real online storage and access control require M2 Supabase integration (`src/services/storageBoundary.js`).
- **Derived Summary CSV**: `coupang_delay_churn_summary.csv` is derived from Page 7 of `ebook/content.js` and is NOT the raw `P5_membership_churn.csv` dataset.
- **Public Deployment Deferred**: Netlify configuration (`netlify.toml`: `command = "npm run build"`, `publish = "dist"`; `Base directory = portfolio` if Git root is `Antigravity/`) is prepared but not deployed in M1.
