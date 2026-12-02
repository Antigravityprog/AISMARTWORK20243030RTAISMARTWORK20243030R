# README.md — 설치, 실행 및 배포 안내 (M1 Baseline)

복구된 대학생 학술 포트폴리오 및 프로젝트 아카이브(`React + Vite + JavaScript + CSS + SVG`)의 로컬 설치·실행·검증 가이드입니다.

## 현재 상태 요약

- **구현됨 (Implemented)**: 8개 공개 섹션(`Home`, `About`, `Projects`, `Research`, `Motion`, `Gallery`, `Archive`, `Contact`), KO/EN 전환, Light/Dark 테마, 클릭 기반 BGM 토글, 재사용 가능한 파일 리소스 뷰어(`Image`, `Video`, `Audio`, `PDF`, `CSV`, `Code`, `.ipynb`), 공개/비공개 격리, 분리된 `/#/admin` 준비 화면
- **테스트 통과 (Tested and Passed)**: `npm.cmd install`, `npm.cmd run build`, `http://localhost:5173/` 전체 공개 에셋 HTTP `200`, 파일 바이트 크기 및 공개/비공개 필터 Node 검증
- **차단됨 / 미검증 (Blocked / Not Verified)**: `chrome_devtools` MCP 미연결로 인한 Chrome 인터랙티브 브라우저 QA (`QA_CHECKLIST.md` 수동 점검 필요)
- **M2 이후 예정 (Planned for M2 or Later)**: `Activities`, `Skills`, `Achievements`, `Blog / Journal` 섹션, 관리자 통계 대시보드, Supabase Auth + Storage(RLS), GitHub/Netlify 공개 배포

## 사전 환경 및 주의사항

- **Node.js**: `v26.14.0` LTS (`npm 11.21.3`) 설치 완료
- **PowerShell 주의사항**:
  - Node.js 설치 전에 이미 열려 있던 터미널이나 Antigravity 세션은 `PATH`에 `C:\Program Files\nodejs`가 반영되지 않았을 수 있습니다. 새 터미널을 열거나 Antigravity를 재시작하세요.
  - PowerShell 실행 정책이 `npm.ps1`을 차단할 경우 `npm` 대신 `npm.cmd`를 사용하세요.
  - 샌드박스 환경에서 `vite build`가 `EPERM: realpath` 오류를 내면 일반 Windows PowerShell에서 실행하세요.

## 설치 및 로컬 실행 방법

```powershell
cd c:\Users\HALLYM\Desktop\Antigravity\portfolio
npm.cmd install
npm.cmd run dev -- --port 5173
```

- **공개 포트폴리오 URL**: `http://localhost:5173/`
- **관리자 준비 페이지 URL** (공개 UI에 링크 없음): `http://localhost:5173/#/admin`
- **복구된 원본 전자책 단독 열기**: `http://localhost:5173/ebook/index.html`

## 프로덕션 빌드 및 프리뷰

```powershell
cd c:\Users\HALLYM\Desktop\Antigravity\portfolio
npm.cmd run build
npm.cmd run preview
```

## 알려진 제한사항 및 Netlify 설정 참고 (M1에서는 배포 미진행)

- `/#/admin`의 파일 업로드는 정적 프론트엔드 특성상 브라우저 현재 탭 세션(`ObjectURL`)에서만 동작하며 온라인에 영구 저장되지 않습니다.
- `coupang_delay_churn_summary.csv`는 `ebook/content.js` 7쪽에서 추출한 파생 요약표이며 원본 CSV가 아닙니다.
- 향후(M2+) Netlify 배포 시 `portfolio/netlify.toml` 기준 설정:
  - Git 저장소 루트가 `Antigravity/`인 경우: **Base directory** `portfolio`, **Build command** `npm run build`, **Publish directory** `dist`
  - Git 저장소 루트가 `portfolio/`인 경우: **Base directory** 비움, **Build command** `npm run build`, **Publish directory** `dist`
