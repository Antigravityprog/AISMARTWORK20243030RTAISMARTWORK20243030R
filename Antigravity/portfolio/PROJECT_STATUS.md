# PROJECT_STATUS.md — 현재 구현 상태 및 M1 감사

**최종 업데이트**: 2026-12-02  
**마일스톤**: M1 (워크스페이스 복구, UI 정비, 파일 리소스 시스템, 관리자 준비) — **코드 구현 및 빌드 통과 / 브라우저 UI QA 미검증(차단됨)**

## 테스트 환경

- **OS**: Windows
- **Node.js**: `v26.14.0` (LTS, `winget` `OpenJS.NodeJS.LTS`로 설치)
- **npm**: `11.21.3` (`npm.cmd`)
- **프레임워크 / 번들러**: `React 18.3.1`, `React DOM 18.3.1`, `Vite v6.4.6`
- **로컬 실행 URL**: `http://localhost:5173/` (관리자 준비 경로: `http://localhost:5173/#/admin`)
- **Git**: 현재 Windows 환경에 미설치
- **Chrome 브라우저 자동화 (`chrome_devtools` MCP)**: 현재 세션에서 미연결로 사용 불가

---

## 상태 분류별 상세 현황

### 1. 구현 완료 (Implemented)
- **공개 섹션 8개**: `Home`, `About` (`About Me` + 타임라인·도구 목록), `Projects` (+ `ProjectDetailModal`), `Research`, `Motion`, `Gallery` (+ `LightboxModal`), `Archive`, `Contact`
- **언어 및 테마**: 한국어(`ko`) / 영어(`en`) 전환, 라이트 / 다크 모드(`data-theme` 및 `localStorage` 저장)
- **반응형 내비게이션 & 오디오**: 데스크톱/모바일 드로어(`Header.jsx`), 사용자 클릭 시에만 동작하는 Web Audio 기반 배경음 토글 및 볼륨 조절(`bgmAudio.js`)
- **재사용 가능한 파일 리소스 시스템**: `FileResourceList.jsx`, `FileResourceCard.jsx`, `FilePreviewModal.jsx`, `fileResourceUtils.js`
  - 이미지, 영상, 오디오, PDF, CSV(표 파싱), 코드/텍스트(`.py`, `.txt` 등), 노트북(`.ipynb`) 미리보기 지원
  - `PPT/PPTX`, `DOC/DOCX`, `XLS/XLSX`, `ZIP` 등 미지원 형식은 가짜/비활성 버튼 없이 "다운로드 필요" 안내 표시
- **공개/비공개 분리**: 공개 페이지 전체에 `getPublicResources()` 적용 (`visibility === 'public'` 항목만 노출)
- **분리된 관리자 준비 워크스페이스 (`/#/admin` 또는 `?admin=1`)**: 공개 내비게이션에 미노출, 로컬 세션 파일 업로드/교체/삭제/메타데이터 편집/공개여부 전환/검색·필터·정렬/JSON 매니페스트 내보내기(`AdminWorkspace.jsx`) 및 M2 Supabase 연동 경계(`storageBoundary.js`)
- **데이터 무결성 표시**: `coupang_delay_churn_summary.csv`에 `파생 요약 (원본 아님)` 배지 및 실제 디스크 크기(`509` bytes) 반영

### 2. 테스트 및 통과 (Tested and Passed)
- `npm.cmd install`: 66개 패키지 설치 완료, 취약점 0건 (`package-lock.json` 생성)
- `npm.cmd run build` (`vite build`): 최종 수정 후 프로덕션 빌드 통과 (`50 modules transformed`, `dist/` 생성)
- 로컬 HTTP `200` 확인: `http://localhost:5173/`, `/ebook/index.html`, `/ebook/motion.html` 및 `/resources/coupang-lastmile/*` 공개 파일 11개 전부 HTTP `200` 응답 확인
- 리소스·프라이버시 무결성 검증(Node 스크립트):
  - 공개 파일 11개 모두 디스크 실존 및 `sizeBytes` 바이트 단위 일치 확인 (`1617922`, `2864349`, `4391`, `509`, `2646`, `187910`, `147875`, `147570`, `161128`, `140176`, `52439`)
  - `getPublicResources()`가 `internal_presentation_draft.docx` (`visibility: 'private'`)를 공개 목록에서 제외함을 확인
  - `parseCsvText()`가 `coupang_delay_churn_summary.csv` 6행 파싱 확인
  - `profile.js`의 `studentId`(`[학번 입력 — Placeholder]`), `email`(`student.placeholder@example.edu`) 및 `ebook/content.js`의 `author`/`student_id`(빈 문자열)로 개인정보 미노출 확인

### 3. 테스트 및 실패 (Tested and Failed)
- **감사 중 발견 및 수정 완료**: 초기 감사 시 `src/data/resources.js`의 `coupang_delay_churn_summary.csv` 크기가 실제 디스크 크기(`509` bytes)와 다른 `344`로 기재되어 있었으며, 이를 `509`로 수정하고 재검증 통과함
- 현재 남아 있는 자동화 빌드/무결성 테스트 실패 항목은 없음 (브라우저 UI 검사는 실패가 아니라 도구 부재로 **차단됨**)

### 4. 미검증 (Not Verified)
- `/` 및 `/#/admin`의 Chrome 실제 렌더링, 시각적 대비(라이트/다크), 데스크톱(`1280x800`)·모바일(`390x844`) 가로 스크롤 유무
- 브라우저 콘솔 오류 및 런타임 네트워크 오류 유무
- 실제 클릭 인터랙션: KO/EN 전환, 테마 전환, 모바일 메뉴, BGM 재생, 프로젝트 상세 모달, 갤러리 라이트박스, Archive 검색/필터/정렬, 파일 미리보기/다운로드, `/#/admin` 로컬 업로드/편집/삭제/JSON 내보내기

### 5. 차단됨 (Blocked)
- **Chrome 자동 브라우저 QA**: `chrome_devtools` MCP 서버 도구가 현재 세션에 연결되어 있지 않아 자동 브라우저 점검 불가 (`QA_CHECKLIST.md`의 수동 점검 절차 참고)

### 6. M2 이후 예정 및 요구사항 갭 감사 (Planned for M2 or Later)

| 수립된 포트폴리오 요구사항 | M1 현재 상태 | 분류 및 예정 단계 |
| --- | --- | --- |
| Home, About Me, Projects, Research, Gallery, Archive, Contact (+ Motion) | 구현 완료 | — |
| **Activities (활동)** | `About` 내부 타임라인 항목만 존재 (독립 섹션 없음) | **갭 -> M2/M3 예정** |
| **Skills (기술 스택)** | `About` 내부 `Verified Toolchain` 목록만 존재 (독립 섹션 없음) | **갭 -> M2/M3 예정** |
| **Achievements (수상·성과)** | 허위 작성을 피하기 위해 미구현 (전용 섹션 없음) | **갭 -> M2/M3 예정** (편집용 플레이스홀더 구조 추가) |
| **Blog / Journal (블로그·기록)** | 미구현 | **갭 -> M3/M4 예정** |
| **별도 관리자 대시보드 및 통계** | `/#/admin` 파일 CRUD·메타 편집 존재, **요약 통계 카드 부재** | **부분 갭 -> M2 예정** |
| **온라인 영구 저장소 및 인증** | 정적 경계(`storageBoundary.js`)만 준비 | **M2 예정** (Supabase Auth + Storage + RLS) |
| **개인정보·실제 프로젝트 반영** | `src/data/profile.js`에 명시적 플레이스홀더 유지 | **사용자 입력 대기** |
| **GitHub + Netlify 배포** | `netlify.toml` 준비 완료, M1 단계에서는 배포 미진행 | **M2+ 예정** |

## 알려진 제한사항

- 정적 React/Vite 사이트 단독으로는 온라인 영구 파일 업로드를 제공하지 않습니다(`/#/admin` 업로드는 브라우저 현재 탭 세션 전용 `ObjectURL`).
- `reanalysis.py`가 참조하는 원본 CSV(`P5_membership_churn.csv`)는 복구 원본 압축파일에 포함되어 있지 않습니다.
- Antigravity Windows 샌드박스 내부에서 `npm run build` 실행 시 `EPERM: realpath`가 발생할 수 있으므로 일반 PowerShell에서 실행해야 합니다.
