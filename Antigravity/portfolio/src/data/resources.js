/**
 * Initial File Resource Catalog
 * Strictly separates `public` vs `private` visibility.
 * Public pages MUST filter with `getPublicResources()`.
 *
 * File sizes match exact byte sizes verified on disk in public/resources/coupang-lastmile/.
 */
export const INITIAL_RESOURCES = [
  {
    id: 'res-infographic-png',
    title: {
      ko: '쿠팡 배송 신뢰 회복 전략 인포그래픽',
      en: 'Last-Mile Delivery Trust Recovery Strategy Infographic'
    },
    filename: 'coupang_delivery_infographic.png',
    extension: 'png',
    fileType: 'image',
    sizeBytes: 1617922,
    description: {
      ko: '라스트마일 배송 지연 문제와 신뢰 회복 전략 요약을 담은 고해상도 인포그래픽 (Desktop 원본에서 복구)',
      en: 'High-resolution strategy infographic summarizing delivery delay drivers and trust recovery plan (recovered from Desktop)'
    },
    updatedAt: '2026-12-02',
    category: 'Visuals & Infographics',
    folder: 'Coupang Last-Mile',
    subfolder: 'Infographics',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/coupang_delivery_infographic.png',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-motion-mp4',
    title: {
      ko: '분석 결과 61초 Motion Effect 영상',
      en: '61-Second Motion Effect Analysis Video'
    },
    filename: 'motion_effect_analysis.mp4',
    extension: 'mp4',
    fileType: 'video',
    sizeBytes: 2864349,
    description: {
      ko: '문제 제기에서 정책 ROI, 실행 로드맵까지 핵심 수치를 압축한 61초 애니메이션 영상',
      en: '61-second animated presentation covering problem framing, churn odds, policy ROI, and roadmap'
    },
    updatedAt: '2026-12-02',
    category: 'Motion & Media',
    folder: 'Coupang Last-Mile',
    subfolder: 'Video',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/motion_effect_analysis.mp4',
    posterUrl: '/resources/coupang-lastmile/poster.jpg',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-reanalysis-py',
    title: {
      ko: '로지스틱 회귀 · 교호작용 · IPW 재분석 스크립트',
      en: 'Logistic Regression, Interaction & IPW Verification Script'
    },
    filename: 'reanalysis.py',
    extension: 'py',
    fileType: 'code',
    sizeBytes: 4391,
    description: {
      ko: '비선형성 우도비 검정, 경쟁사 멤버십 교호항 검정, 경과일 3분위 층화 및 IPW 보정 코드 (원본 CSV 별도 필요)',
      en: 'Python script for linearity LR test, competitor interaction check, and IPW recency stratification (requires original CSV)'
    },
    updatedAt: '2026-11-23',
    category: 'Data & Scripts',
    folder: 'Coupang Last-Mile',
    subfolder: 'Analysis',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/reanalysis.py',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-churn-summary-csv',
    title: {
      ko: '지연 횟수별 실제 해지율 파생 요약 테이블 (ebook p.7 추출 · 원본 데이터 아님)',
      en: 'Derived Summary CSV: Actual Churn Rate by Delay Frequency (ebook p.7 · NOT Raw Dataset)'
    },
    filename: 'coupang_delay_churn_summary.csv',
    extension: 'csv',
    fileType: 'csv',
    sizeBytes: 509,
    description: {
      ko: '원본 CSV(P5_membership_churn.csv)가 아닌, 복구된 ebook/content.js 7쪽 요약 수치를 CSV 표로 정리한 파생 자료입니다.',
      en: 'Derived summary table extracted from recovered ebook/content.js Page 7 metrics (NOT the original raw P5_membership_churn.csv dataset).'
    },
    updatedAt: '2026-12-02',
    category: 'Data & Scripts',
    folder: 'Coupang Last-Mile',
    subfolder: 'Tables',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/coupang_delay_churn_summary.csv',
    visibility: 'public',
    sourceOrigin: 'reconstructed'
  },
  {
    id: 'res-ebook-readme',
    title: {
      ko: '전자책 프로젝트 안내 및 폴더 구성 문서',
      en: 'Recovered E-Book Project README & Structure Guide'
    },
    filename: 'README.txt',
    extension: 'txt',
    fileType: 'code',
    sizeBytes: 2646,
    description: {
      ko: '전자책 실행, 배경음악 추가 및 Netlify 배포 안내가 담긴 원본 README.txt',
      en: 'Original README.txt detailing flipbook usage, audio setup, and Netlify static deployment'
    },
    updatedAt: '2026-12-02',
    category: 'Reports & Docs',
    folder: 'Coupang Last-Mile',
    subfolder: 'Docs',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/README.txt',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-v1-png',
    title: {
      ko: '시각화 V1: 핵심 지표 요약 플레이트',
      en: 'Visualization V1: Executive Metrics Summary'
    },
    filename: 'V1.png',
    extension: 'png',
    fileType: 'image',
    sizeBytes: 187910,
    description: {
      ko: '보고서 3쪽 한눈에 보기 시각화 이미지 (ebook/assets/V1.png)',
      en: 'Executive summary visualization plate used on Page 3 of the recovered report'
    },
    updatedAt: '2026-12-02',
    category: 'Visuals & Infographics',
    folder: 'Coupang Last-Mile',
    subfolder: 'Charts',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/V1.png',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-v2-png',
    title: {
      ko: '시각화 V2: 지연 발생 요인 분석',
      en: 'Visualization V2: Delay Drivers & Workload Illusion'
    },
    filename: 'V2.png',
    extension: 'png',
    fileType: 'image',
    sizeBytes: 147875,
    description: {
      ko: '지역 유형 및 일일 배송 물량에 따른 지연율 분석 시각화 (ebook/assets/V2.png)',
      en: 'Regional and daily delivery volume delay analysis plate (ebook/assets/V2.png)'
    },
    updatedAt: '2026-12-02',
    category: 'Visuals & Infographics',
    folder: 'Coupang Last-Mile',
    subfolder: 'Charts',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/V2.png',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-v3-png',
    title: {
      ko: '시각화 V3: 지연 이후 평점 및 CS 변화',
      en: 'Visualization V3: Post-Delay Ratings & CS Escalation'
    },
    filename: 'V3.png',
    extension: 'png',
    fileType: 'image',
    sizeBytes: 147570,
    description: {
      ko: '배송 지연 전후 고객 평점(4.71→3.01) 및 CS 접수율 변화 시각화 (ebook/assets/V3.png)',
      en: 'Customer rating drop and CS contact rate surge visualization (ebook/assets/V3.png)'
    },
    updatedAt: '2026-12-02',
    category: 'Visuals & Infographics',
    folder: 'Coupang Last-Mile',
    subfolder: 'Charts',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/V3.png',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-v4-png',
    title: {
      ko: '시각화 V4: 정책별 시나리오 ROI 비교',
      en: 'Visualization V4: Policy ROI Scenario Comparison'
    },
    filename: 'V4.png',
    extension: 'png',
    fileType: 'image',
    sizeBytes: 161128,
    description: {
      ko: '280건 상한제, 가치가중 선제 케어, 전 회원 쿠폰의 시나리오별 순편익 비교 (ebook/assets/V4.png)',
      en: 'Net benefit comparison across 280-stop cap, value-weighted care, and blanket coupons'
    },
    updatedAt: '2026-12-02',
    category: 'Visuals & Infographics',
    folder: 'Coupang Last-Mile',
    subfolder: 'Charts',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/V4.png',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-v5-png',
    title: {
      ko: '시각화 V5: M1~M6 실행 로드맵',
      en: 'Visualization V5: M1–M6 Implementation Roadmap'
    },
    filename: 'V5.png',
    extension: 'png',
    fileType: 'image',
    sizeBytes: 140176,
    description: {
      ko: '즉시 시행, 6개 캠프 8주 A/B 파일럿, 전사 확대 로드맵 시각화 (ebook/assets/V5.png)',
      en: 'Phased rollout and pilot KPI roadmap chart (ebook/assets/V5.png)'
    },
    updatedAt: '2026-12-02',
    category: 'Visuals & Infographics',
    folder: 'Coupang Last-Mile',
    subfolder: 'Charts',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/V5.png',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-poster-jpg',
    title: {
      ko: '모션 분석 영상 대표 포스터 이미지',
      en: 'Motion Analysis Video Poster Still'
    },
    filename: 'poster.jpg',
    extension: 'jpg',
    fileType: 'image',
    sizeBytes: 52439,
    description: {
      ko: 'motion_effect_analysis.mp4 대표 스틸 이미지',
      en: 'Poster thumbnail frame for motion_effect_analysis.mp4'
    },
    updatedAt: '2026-12-02',
    category: 'Motion & Media',
    folder: 'Coupang Last-Mile',
    subfolder: 'Video',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: true,
    url: '/resources/coupang-lastmile/poster.jpg',
    visibility: 'public',
    sourceOrigin: 'recovered'
  },
  {
    id: 'res-private-draft-docx',
    title: {
      ko: '[비공개 초안 예시] 내부 발표 대본 및 미검증 메모 (Admin 전용)',
      en: '[Private Draft Example] Internal Presentation Script (Admin Only)'
    },
    filename: 'internal_presentation_draft.docx',
    extension: 'docx',
    fileType: 'doc',
    sizeBytes: null,
    description: {
      ko: '비공개(private) 상태가 공개 페이지에 노출되지 않음을 검증하기 위한 관리자 전용 메타데이터 항목입니다.',
      en: 'Admin-only private draft entry demonstrating that non-public items never render on public pages.'
    },
    updatedAt: '2026-12-02',
    category: 'Reports & Docs',
    folder: 'Internal Drafts',
    subfolder: 'Private',
    projectId: 'coupang-lastmile-churn',
    downloadSupported: false,
    url: null,
    visibility: 'private',
    sourceOrigin: 'reconstructed'
  }
];
