# RECOVERY_REPORT.md — 복구 과정과 한계

**작성일**: 2026-12-02  
**대상 워크스페이스**: `c:\Users\HALLYM\Desktop\Antigravity`

## 1. 초기 탐색 및 발견 결과

- **워크스페이스 루트**: 초기 확인 시 `Antigravity_M1_Recovery_Completion_Prompt.txt` 1개 파일만 존재했습니다. 기존 `portfolio/`, `.git`, `package.json`, `portfolio-m1-bundle.txt`, `PROJECT_STATUS.md`, `#Project/` 폴더는 디스크에 남아 있지 않았습니다. (`C:\ProgramData\Naraesoft\Magic Recovery`가 설치된 실습실 PC 환경으로 초기화/리셋 이력이 추정됩니다.)
- **발견된 로컬 복구 원본**:
  - `c:\Users\HALLYM\Desktop\netlify_site.zip`: 완성된 `ebook/` 정적 사이트(`index.html`, `app.js`, `style.css`, `content.js`, `motion.html`, `README.txt`, `lib/page-flip.browser.js`, `assets/V1.png`~`V5.png`, `assets/video/motion_effect_analysis.mp4`, `assets/video/poster.jpg`, `analysis/reanalysis.py`)
  - `c:\Users\HALLYM\Desktop\submission_bundle.zip`: 제출용 패키지(`1_사이트_netlify에올린폴더/ebook/`, `2_영상_MotionEffect/`, `3_이미지/`, `4_배경음악/`, `제출체크리스트.txt`)
  - `c:\Users\HALLYM\Desktop\쿠팡 배송 신뢰 회복 전략 인포그래픽.png`: 전략 인포그래픽 이미지
- **보존된 무관 파일**: `C:\Users\HALLYM\Downloads\html-main (3)\html-main\portfolio.html`(2026-05-27 수업용 `(주)비에이텍` 사이트) 및 `Downloads\Web_ebook*` 등은 수정/삭제 없이 그대로 보존했습니다.

## 2. 생성된 백업 위치

- **작업 전 복구 원본 백업**: `c:\Users\HALLYM\Desktop\Antigravity\_backups\recovery_20261202_1547\` (`Antigravity_M1_Recovery_Completion_Prompt.txt`, `netlify_site.zip`, `submission_bundle.zip`)
- **검증된 M1 최종 백업**: `c:\Users\HALLYM\Desktop\Antigravity\_backups\verified_m1_20261202_1640\portfolio\` (`src/`, `public/`, 설정 파일, `package-lock.json`, 6종 문서 포함; `node_modules/` 및 `dist/` 제외 — 이전 스냅샷 `verified_m1_20261202_1628` 포함)

## 3. 구성 요소별 복구 상태 및 한계

| 구성 요소 | 상태 | 비고 및 한계 |
| --- | --- | --- |
| `ebook/` (12쪽 분석 전자책, `reanalysis.py`, `V1`~`V5`, `motion_effect_analysis.mp4`, `poster.jpg`) | **복구 완료 · HTTP 200 확인** | `c:\Users\HALLYM\Desktop\Antigravity\ebook\`에 원본 그대로 추출 보존, 웹 열람을 위해 `portfolio/public/`에도 복사 |
| `쿠팡 배송 신뢰 회복 전략 인포그래픽.png` | **복구 완료 · HTTP 200 확인** | `portfolio/public/resources/coupang-lastmile/coupang_delivery_infographic.png` (1,617,922 bytes) |
| 기존 React + Vite `portfolio/` 소스 코드 | **유실 -> 재구성 (구현 완료 · 빌드 통과)** | 로컬에 기존 React 소스·번들이 없어 M1 요구사항과 복구된 `ebook/` 메타데이터를 기반으로 재구성 |
| `coupang_delay_churn_summary.csv` | **파생 요약 생성 (원본 아님 · 검증 통과)** | 복구된 `ebook/content.js` 7쪽 수치만 추출해 CSV 미리보기용으로 생성 (`509` bytes, UI에 `파생 요약` 명시) |
| `#Project/`, `portfolio-m1-bundle.txt`, 원본 CSV (`P5_membership_churn.csv`), `.git` | **누락 (Missing)** | 디스크 어디에서도 발견되지 않았으며 임의 복제/허위 작성하지 않음 |
| 이름, 학번, 자기소개, 이메일, GitHub URL | **플레이스홀더 (미검증)** | `ebook/content.js`에서 확인된 소속(`한림대학교 경영학과 · AI 스마트워크`)만 반영하고 개인정보는 플레이스홀더 처리 |
| Node.js `v26.14.0` & npm `11.21.3` | **환경 복구 완료 (테스트 통과)** | `winget`으로 설치, `npm.cmd run build` 정상 동작 확인 |
| Chrome 브라우저 UI QA | **차단됨 · 미검증** | `chrome_devtools` MCP 미연결로 수동 검증 필요 |
| `Activities`, `Skills`, `Achievements`, `Blog / Journal`, 관리자 통계 | **M2 이후 예정** | 현재 M1 범위 갭으로 식별 및 로드맵 등록 |

## 4. 복구의 주요 한계점

1. **원본 React 코드 미복구**: 기존 React+Vite 포트폴리오 파일이 유실되어, `ebook/` 외의 UI 컴포넌트는 요구사항 기반 **재구성(Reconstructed)** 산출물입니다.
2. **원본 Raw 데이터 부재**: `reanalysis.py`는 복구되었으나 원본 CSV 파일이 없어 포트폴리오에서는 요약 파생 CSV만 제공하며 원본 데이터로 표현하지 않았습니다.
3. **브라우저 실사 미완료**: 로컬 서버 HTTP 200 및 정적 빌드는 통과했으나, 실제 Chrome 렌더링 QA는 환경 제약(`chrome_devtools` MCP 부재)으로 미검증 상태입니다.
