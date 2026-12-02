# ROADMAP_M2_M7.md — 이후 개발 계획

검증된 M1 정적 포트폴리오 베이스라인을 유지하면서, M1 감사에서 확인된 요구사항 갭과 클라우드 저장소 연동을 단계적으로 완성합니다.

## M1 현황 요약 (인수인계 기준)
- **구현 및 빌드 통과**: 8개 공개 섹션, 파일 리소스 미리보기/다운로드 시스템, 공개/비공개 격리, `/#/admin` 로컬 준비 UI
- **미검증 / 차단됨**: Chrome 브라우저 UI QA (`QA_CHECKLIST.md` 수동 검증으로 이관)
- **식별된 요구사항 갭**: `Activities`, `Skills`, `Achievements`, `Blog / Journal` 독립 섹션 부재, 관리자 요약 통계 부재

---

## M2 — 브라우저 QA 완료, 핵심 갭 섹션 추가 및 Supabase 연동
1. **M1 브라우저 QA 최종 서명**: Chrome에서 `QA_CHECKLIST.md` 미검증 항목 전수 확인
2. **누락 섹션 보완**:
   - `Activities`: 학내·외 활동 이력 독립 섹션 및 카테고리 필터
   - `Skills`: 분석·웹·시각화 도구 분류형 기술 스택 섹션
   - `Achievements`: 수상·자격·장학 기록용 구조화 섹션 (허위 항목 없이 플레이스홀더 지원)
3. **관리자 대시보드 통계 추가**:
   - `/#/admin` 상단에 전체 자료 수, 공개/비공개 비율, 총 파일 용량, 프로젝트별 자료 분포 통계 카드 추가
4. **Supabase Auth + Storage(RLS) 연동**:
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 환경변수 구성 (`service_role` 키 클라이언트 노출 금지)
   - `visibility = 'public'` 공개 읽기 RLS 및 인증 관리자 전용 쓰기 RLS 정책 적용
   - `src/services/storageBoundary.js`의 `SupabaseStorageBoundary` 구현 연결

## M3 — Blog / Journal 및 개인화 완료
- `Blog / Journal` 섹션(학습 기록·회고 글 목록 및 읽기 모달, 태그/검색 필터) 구현
- `src/data/profile.js`의 개인정보·연락처 플레이스홀더를 실제 승인된 정보로 교체
- 두 번째 학술/웹 프로젝트 및 실제 첨부 자료 추가

## M4 — 모션 및 오디오 고도화
- 추가 모션 그래픽 작업물, 스토리보드, 라이선스가 명시된 정식 배경음원(`mp3`/`ogg`) 연결

## M5 — 연구 리포트 및 노트북 뷰어 고도화
- `.ipynb` 노트북 코드 하이라이팅 및 출력 셀/차트 렌더링 개선
- 합성 데이터·파생 데이터·원본 데이터 구분 메타데이터 카드 강화

## M6 — Git, 자동화 테스트 및 Netlify CI/CD
- Git 설치 및 GitHub 저장소 연결, Netlify 자동 배포 설정 (`npm run build` -> `dist`)
- Playwright 기반 E2E 스모크 테스트 및 링크/용량 무결성 CI 스크립트 자동화

## M7 — 접근성(WCAG AA) 및 성능 최종 점검
- 키보드 포커스 트랩, 스크린리더 레이블, 라이트/다크 명도 대비 전수 점검
- 이미지 최적화 및 미디어 스트리밍 성능 튜닝
