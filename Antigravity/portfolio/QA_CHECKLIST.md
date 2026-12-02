# QA_CHECKLIST.md — 실제 테스트 통과 · 실패 · 미검증 항목

**테스트 환경**: Windows · Node.js `v26.14.0` · npm `11.21.3` · Vite `v6.4.6` · 로컬 URL `http://localhost:5173/`

## 상태 범례
- **구현됨 (Implemented)**
- **테스트 통과 (Tested and Passed)**
- **테스트 실패 (Tested and Failed)**
- **미검증 (Not Verified)**
- **차단됨 (Blocked)**
- **M2 이후 예정 (Planned for M2 or Later)**

---

## 1. 빌드 · 로컬 서버 · 데이터 무결성 (테스트 통과)

- [x] **테스트 통과**: `npm.cmd install` 완료 (취약점 0건, `package-lock.json` 생성).
- [x] **테스트 통과**: 최종 수정 후 `npm.cmd run build` (`vite build`) 성공 (`50 modules`, `dist/` 산출물 확인).
- [x] **테스트 통과**: `http://localhost:5173/`, `/ebook/index.html`, `/ebook/motion.html` HTTP `200` 응답 확인.
- [x] **테스트 통과**: `/resources/coupang-lastmile/` 내 공개 파일 11개 전부 HTTP `200` 및 디스크 바이트 크기 일치 확인 (`coupang_delay_churn_summary.csv`의 `344 -> 509` bytes 불일치는 감사 중 **테스트 실패로 발견 후 수정 및 재통과**).
- [x] **테스트 통과**: `getPublicResources(INITIAL_RESOURCES)`가 공개 11건만 반환하고 비공개 `internal_presentation_draft.docx` 1건을 제외함.
- [x] **테스트 통과**: `parseCsvText()`가 `coupang_delay_churn_summary.csv` 6행을 정상 파싱하며, `getPreviewCapability()`가 미리보기/다운로드 전용 형식을 정확히 구분함.
- [x] **테스트 통과**: 실제 학번 및 개인 이메일 미노출 확인 (`profile.js` 플레이스홀더 유지, `ebook/content.js` 빈 문자열 유지).

---

## 2. Chrome 브라우저 UI QA (**차단됨 / 미검증 — NOT VERIFIED**)

> **사유**: 현재 세션에서 `chrome_devtools` MCP 서버가 연결되어 있지 않아 자동 브라우저 점검이 **차단됨(Blocked)** 상태입니다. 아래 항목은 Chrome에서 직접 수동 확인하기 전까지 **미검증(NOT VERIFIED)** 으로 유지됩니다.

### 재현 가능한 수동 테스트 절차
1. PowerShell에서 로컬 서버가 실행 중인지 확인합니다(`cd c:\Users\HALLYM\Desktop\Antigravity\portfolio; npm.cmd run dev -- --port 5173`).
2. Google Chrome에서 `F12`로 DevTools(**Console**, **Network** 탭)를 엽니다.
3. `http://localhost:5173/`에 접속해 데스크톱 화면에서 아래 항목을 점검한 뒤, DevTools Device Toolbar(`Ctrl+Shift+M`)를 `390x844` 모바일로 전환해 재확인합니다.
4. `http://localhost:5173/#/admin`으로 이동해 관리자 준비 화면을 점검합니다.

### 수동 점검 체크리스트 (모두 **NOT VERIFIED**)

- [ ] **NOT VERIFIED (차단됨)**: `/` 접속 시 Console 오류 0건, Network 탭 실패(404 등) 0건 (`V1`~`V5`, 인포그래픽, `poster.jpg`, `motion_effect_analysis.mp4` 로딩 확인).
- [ ] **NOT VERIFIED (차단됨)**: 데스크톱(`1280x800`) 및 모바일(`390x844`)에서 가로 넘침 없이 레이아웃이 유지되며, 모바일 햄버거 메뉴 열기/닫기(`Escape` 키 포함)가 정상 동작함.
- [ ] **NOT VERIFIED (차단됨)**: 상단 내비게이션 8개 링크(`Home`~`Contact`) 스크롤 이동이 정상 동작하고, 공개 헤더·푸터 어디에도 Admin 링크가 노출되지 않음.
- [ ] **NOT VERIFIED (차단됨)**: `KO / EN` 토글 클릭 시 모든 섹션·모달·파일 카드 텍스트가 전환됨.
- [ ] **NOT VERIFIED (차단됨)**: `Light / Dark` 테마 전환 시 가독성/대비가 유지되고 새로고침 후에도 유지됨.
- [ ] **NOT VERIFIED (차단됨)**: `BGM` 버튼 클릭 시에만 배경음이 재생되고, 볼륨 슬라이더 조절 및 정지가 오류 없이 동작함.
- [ ] **NOT VERIFIED (차단됨)**: Projects 카테고리 필터 및 `상세 및 자료 보기` 모달, `/ebook/index.html` 새 창 열기가 정상 동작함.
- [ ] **NOT VERIFIED (차단됨)**: Motion 섹션에서 `motion_effect_analysis.mp4` 재생, `/ebook/motion.html` 열기, 미등록 슬롯의 `Unavailable` 안내 표시 확인.
- [ ] **NOT VERIFIED (차단됨)**: Gallery 카테고리 필터 및 `LightboxModal` (`이전`, `다음`, `Esc`) 동작 확인.
- [ ] **NOT VERIFIED (차단됨)**: Archive 검색, 폴더/파일유형 필터, 정렬 동작 확인, `internal_presentation_draft.docx` 비노출 확인, `coupang_delay_churn_summary.csv`의 `파생 요약 (원본 아님)` 배지 확인.
- [ ] **NOT VERIFIED (차단됨)**: 파일 미리보기 및 다운로드 확인:
  - 이미지(`V1.png`, 인포그래픽), 영상(`motion_effect_analysis.mp4`), CSV 표(`coupang_delay_churn_summary.csv`), 코드/텍스트(`reanalysis.py`, `README.txt`, 코드 복사 버튼)
  - PDF / 오디오 / `.ipynb` 미리보기 (`/#/admin`에서 로컬 파일 선택으로 테스트 가능)
- [ ] **NOT VERIFIED (차단됨)**: Contact 이메일/GitHub 복사 버튼 피드백 및 `mailto:` 메일 앱 연결 확인.
- [ ] **NOT VERIFIED (차단됨)**: `/#/admin`에서 정적 저장소 한계 경고 배너 확인, `internal_presentation_draft.docx`의 `Private` 배지 확인, 로컬 파일 추가·교체·메타 수정·공개전환·삭제·JSON 내보내기 및 `/` 복귀 확인.

---

## 3. M2 이후 예정 항목 (요구사항 갭)

- [ ] **M2 이후 예정**: `Activities`, `Skills`, `Achievements`, `Blog / Journal` 독립 섹션 추가.
- [ ] **M2 이후 예정**: `/#/admin` 관리자 요약 통계 대시보드 추가.
- [ ] **M2 이후 예정**: Supabase Auth + Supabase Storage(RLS) 연동.
