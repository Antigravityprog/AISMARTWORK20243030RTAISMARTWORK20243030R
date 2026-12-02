/**
 * Editable Academic Profile Configuration
 * Verified recovered affiliation from ebook/content.js:
 *   "한림대학교 경영학과 · AI 스마트워크"
 * All other personal fields are explicitly marked as editable placeholders.
 */
export const PROFILE = {
  brandMark: 'HALLYM · PORTFOLIO',
  name: {
    ko: '[이름 입력 — Placeholder]',
    en: '[Student Name — Placeholder]',
    isPlaceholder: true
  },
  studentId: {
    value: '[학번 입력 — Placeholder]',
    isPlaceholder: true
  },
  affiliation: {
    ko: '한림대학교 경영학과 · AI 스마트워크',
    en: 'Hallym University · Business Administration & AI Smart Work',
    isPlaceholder: false
  },
  headline: {
    ko: '데이터 기반 의사결정과 인터랙티브 웹을 연결하는 학부 연구 아카이브',
    en: 'Undergraduate Academic Portfolio Bridging Data Analysis & Interactive Web',
    isPlaceholder: false
  },
  subheadline: {
    ko: '비즈니스 데이터 분석, 실증적 연구 정리, 모션 시각화와 프로젝트 자료 아카이브를 하나의 정돈된 공간에 기록합니다.',
    en: 'Documenting empirical business analysis, structured research notes, motion visualizations, and downloadable project resources.',
    isPlaceholder: false
  },
  bio: {
    ko: '[자기소개 Placeholder] 한림대학교 경영학과 및 AI 스마트워크 트랙에서 데이터 분석, 문제 정의, 시각화 보고서 웹 구현 프로젝트를 수행하고 있습니다. 이 문구는 src/data/profile.js에서 실제 이력으로 교체할 수 있습니다.',
    en: '[Bio Placeholder] Undergraduate student in Business Administration & AI Smart Work at Hallym University, focusing on data-driven problem framing, statistical modeling, and interactive web presentation. Edit this section in src/data/profile.js.',
    isPlaceholder: true
  },
  focusAreas: [
    {
      id: 'analytics',
      title: { ko: '데이터 분석 & ROI 모델링', en: 'Data Analysis & ROI Modeling' },
      desc: {
        ko: '로지스틱 회귀, 성향점수 역확률 가중(IPW), 시나리오 기반 비용-편익 분석 및 한계점 명시',
        en: 'Logistic regression, IPW stratification, scenario-based cost-benefit modeling, and transparent limitation reporting'
      },
      status: 'recovered-practice'
    },
    {
      id: 'web',
      title: { ko: '인터랙티브 웹 & 전자책', en: 'Interactive Web & E-Book' },
      desc: {
        ko: '정적 웹 기술과 React + Vite 기반의 반응형 리포트 및 자료 열람 인터페이스 구축',
        en: 'Building responsive interactive reports and resource interfaces using static web technologies and React + Vite'
      },
      status: 'recovered-practice'
    },
    {
      id: 'motion',
      title: { ko: '데이터 모션 & 인포그래픽', en: 'Data Motion & Infographics' },
      desc: {
        ko: '문제-분석-해결 구조를 61초 애니메이션과 고해상도 인포그래픽으로 전달',
        en: 'Communicating problem-analysis-solution narratives via animated motion graphics and visual infographics'
      },
      status: 'recovered-practice'
    }
  ],
  tools: [
    { label: 'Python (pandas, scikit-learn, scipy)', verifiedFrom: 'ebook/analysis/reanalysis.py' },
    { label: 'React + Vite + JavaScript + CSS', verifiedFrom: 'M1 Portfolio Spec' },
    { label: 'HTML5 / StPageFlip / Motion Graphics', verifiedFrom: 'ebook/index.html & motion.html' },
    { label: 'GitHub & Netlify Static Hosting', verifiedFrom: 'M1 Deployment Target' }
  ],
  timeline: [
    {
      period: '2026',
      title: {
        ko: '한림대 PBL 분석 보고서 & 인터랙티브 웹 전자책 (회복됨)',
        en: 'Hallym PBL Analysis Report & Interactive Web E-Book (Recovered)'
      },
      detail: {
        ko: '라스트마일 배송 품질과 멤버십 해지 연관성 분석, reanalysis.py 검증, 12쪽 웹 전자책 및 61초 Motion Effect 제작',
        en: 'Last-mile delivery quality vs. churn analysis, reanalysis.py verification, 12-page flipbook & 61s Motion Effect'
      },
      isPlaceholder: false
    },
    {
      period: '[YYYY.MM — Placeholder]',
      title: {
        ko: '[추가 학술 프로젝트 / 인턴십 / 연구 이력 입력란]',
        en: '[Additional Academic Project / Coursework / Experience Slot]'
      },
      detail: {
        ko: '실제 이력 및 성과만 추가할 수 있도록 비워 둔 편집용 템플릿 항목입니다.',
        en: 'Editable template slot reserved for verified personal academic milestones.'
      },
      isPlaceholder: true
    }
  ],
  contact: {
    email: 'student.placeholder@example.edu',
    emailIsPlaceholder: true,
    githubUrl: 'https://github.com/placeholder-username',
    githubLabel: 'github.com/placeholder-username',
    githubIsPlaceholder: true,
    location: {
      ko: '춘천 · 한림대학교 (편집 가능)',
      en: 'Chuncheon · Hallym University (Editable)'
    }
  }
};
