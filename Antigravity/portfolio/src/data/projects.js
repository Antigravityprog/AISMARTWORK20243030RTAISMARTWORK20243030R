/**
 * Projects Catalog
 * - `coupang-lastmile-churn`: Recovered real PBL project from netlify_site.zip (ebook/)
 * - Placeholder slots: Clearly labeled for M2–M7 expansion without fabricated claims
 */
export const PROJECTS = [
  {
    id: 'coupang-lastmile-churn',
    status: 'recovered',
    isPlaceholder: false,
    category: 'Data & Research',
    categoryKey: 'research',
    year: '2026',
    tags: ['Logistic Regression', 'IPW', 'Python', 'Interactive E-Book', 'Motion'],
    title: {
      ko: '배송 지연이 멤버십 해지로 이어지는가: 라스트마일 품질 투자 ROI',
      en: 'Does Delivery Delay Drive Membership Churn? Last-Mile Quality ROI'
    },
    subtitle: {
      ko: '한림대 경영학과 · AI 스마트워크 PBL (가상 합성 데이터 기반 분석)',
      en: 'Hallym Univ. Business Admin · AI Smart Work PBL (Synthetic Dataset)'
    },
    summary: {
      ko: '배송 20,000건·회원 8,000명·기사 3,000명의 PBL 합성 데이터를 바탕으로 배송 지연과 멤버십 해지 간 연관성을 검정하고, 280건 상한제와 타겟 케어 정책의 ROI를 분석한 뒤 12쪽 인터랙티브 웹 전자책과 61초 모션 영상으로 구현했습니다.',
      en: 'Analyzed associations between last-mile delivery delays and membership churn across 20,000 synthetic deliveries, evaluated ROI of a 280-stop cap vs. targeted care, and published a 12-page interactive flipbook plus 61s motion narrative.'
    },
    problem: {
      ko: '현장에서는 기사 경력·공동현관·날씨 등을 지연 원인으로 지목하지만, 정량 데이터로 요인별 영향과 멤버십 해지 연계 여부가 검증되지 않은 상태였습니다. 또한 무차별 쿠폰 지급과 물류 과부하 완화(상한제) 중 어떤 대안이 재무적으로 타당한지 비교가 필요했습니다.',
      en: 'Operations teams attributed delays to driver tenure, building access, or weather without quantitative validation, and lacked an empirical comparison between blanket retention coupons and structural delivery-load caps.'
    },
    method: {
      ko: 'Python(pandas, scikit-learn, scipy)으로 로지스틱 회귀 비선형성 우도비 검정(LR p=0.77), 경쟁사 멤버십 교호작용 검정, 최근 구매 경과일 3분위 층화 및 IPW(역확률 가중) 보정을 수행했습니다. 결과를 StPageFlip 12쪽 전자책과 HTML/CSS/MP4 모션으로 시각화했습니다.',
      en: 'Performed logistic regression linearity checks (LR p=0.77), competitor-membership interaction tests, and IPW-adjusted recency stratification in Python (reanalysis.py), then presented findings via a 12-page StPageFlip e-book and 61s motion graphic.'
    },
    findings: [
      { value: '10.57%', label: { ko: '전체 배송 지연율 (20,000건 중 2,115건)', en: 'Overall delay rate (2,115 / 20,000 deliveries)' } },
      { value: '1.507x', label: { ko: '지연 +1회당 해지 오즈비 (95% CI 1.405~1.616)', en: 'Churn odds ratio per +1 delay (95% CI 1.405–1.616)' } },
      { value: '+9.42억원', label: { ko: '280건 상한제 연 순편익 (시나리오 가정, 보수 -1.48억)', en: '280-cap annual net benefit (scenario base; conservative -1.48B KRW)' } },
      { value: '-205.13억원', label: { ko: '전 회원 1만원 쿠폰 연 순손실 (외삽 추정치)', en: 'Blanket 10k KRW coupon annual net loss (extrapolated)' } }
    ],
    limitations: [
      {
        ko: '주문-배송-회원 공통 식별자 부재로 지역 유형 기준 가상 연계 수행',
        en: 'No shared order-delivery-member ID; linked synthetically by region type'
      },
      {
        ko: '관찰 데이터 기반 연관성이며 인과 효과는 6개 캠프 8주 A/B 파일럿으로 검증 필요',
        en: 'Observational associations only; causal impact requires an 8-week 6-camp A/B pilot'
      },
      {
        ko: '금액 추정은 공헌이익률 5~15% 및 비용 배수 1.0~2.0배 가정에 의존',
        en: 'Financial projections depend on 5–15% contribution margin & 1.0–2.0x cost assumptions'
      }
    ],
    externalInteractiveUrl: '/ebook/index.html',
    thumbnail: '/resources/coupang-lastmile/V1.png'
  },
  {
    id: 'm2-web-template-slot',
    status: 'placeholder',
    isPlaceholder: true,
    category: 'Web & Interactive',
    categoryKey: 'web',
    year: 'M2–M3',
    tags: ['React', 'Template Slot', 'Upcoming'],
    title: {
      ko: '[프로젝트 슬롯 02 — 인터랙티브 웹 / 대시보드 예정]',
      en: '[Project Slot 02 — Interactive Web / Dashboard Upcoming]'
    },
    subtitle: {
      ko: 'M2~M7 로드맵 확장용 편집 슬롯 (허위 내용 없음)',
      en: 'Editable placeholder slot for M2–M7 expansion (no fabricated metrics)'
    },
    summary: {
      ko: '향후 인터랙티브 웹 애플리케이션 또는 프론트엔드 UI 과제가 완성되면 src/data/projects.js 에 실제 설명과 첨부 파일을 연결합니다.',
      en: 'Reserved for a future interactive web application or frontend UI case study. Populate verified details and files in src/data/projects.js.'
    },
    problem: {
      ko: '[편집 예정] 실제 프로젝트 배경과 해결할 문제를 입력하세요.',
      en: '[Editable] Document the real problem statement once the project is completed.'
    },
    method: {
      ko: '[편집 예정] 사용된 기술 스택과 설계 결정을 입력하세요.',
      en: '[Editable] Document architecture, stack, and design decisions.'
    },
    findings: [],
    limitations: [],
    externalInteractiveUrl: null,
    thumbnail: null
  },
  {
    id: 'm3-motion-template-slot',
    status: 'placeholder',
    isPlaceholder: true,
    category: 'Motion & Visual',
    categoryKey: 'motion',
    year: 'M4–M5',
    tags: ['Motion', 'Visual', 'Upcoming'],
    title: {
      ko: '[프로젝트 슬롯 03 — 모션 및 비주얼 아카이브 예정]',
      en: '[Project Slot 03 — Motion & Visual Case Study Upcoming]'
    },
    subtitle: {
      ko: 'M4~M5 미디어·시각화 프로젝트 확장용 슬롯',
      en: 'Editable placeholder slot for upcoming motion & visual work'
    },
    summary: {
      ko: '새 영상, 스토리보드, 인포그래픽이 준비되면 이 슬롯을 교체하여 공개 갤러리 및 자료 시스템과 연동합니다.',
      en: 'Replace this slot when new motion graphics, storyboards, or visual deliverables are ready to publish.'
    },
    problem: {
      ko: '[편집 예정] 시각적 커뮤니케이션 목표를 기록하세요.',
      en: '[Editable] Define the visual communication objective.'
    },
    method: {
      ko: '[편집 예정] 제작 도구와 워크플로우를 기록하세요.',
      en: '[Editable] Record production tools and workflow.'
    },
    findings: [],
    limitations: [],
    externalInteractiveUrl: null,
    thumbnail: null
  }
];
