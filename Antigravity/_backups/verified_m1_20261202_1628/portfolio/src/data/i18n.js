export const UI_TEXT = {
  ko: {
    skipToContent: '본문으로 건너뛰기',
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      research: 'Research',
      motion: 'Motion',
      gallery: 'Gallery',
      archive: 'Archive',
      contact: 'Contact'
    },
    controls: {
      langToggle: 'EN',
      langAria: '영어로 전환',
      themeToDark: '다크 모드',
      themeToLight: '라이트 모드',
      bgmPlay: '배경음 켜기',
      bgmPause: '배경음 끄기',
      bgmNotice: '브라우저 정책에 따라 사용자가 직접 재생을 눌러야 작동합니다.',
      menuOpen: '메뉴 열기',
      menuClose: '메뉴 닫기'
    },
    badges: {
      recovered: '복구된 실자료 (Recovered)',
      placeholder: '편집용 템플릿 (Placeholder)',
      synthetic: 'PBL 가상 합성 데이터',
      publicOnly: '공개 자료만 표시됨'
    },
    home: {
      eyebrow: 'M1 Academic Portfolio · Reconstructed Baseline',
      ctaProjects: '프로젝트 살펴보기',
      ctaArchive: '자료 아카이브 열기',
      ctaEbook: '복구된 전자책 열기',
      quickStatsTitle: '복구 및 검증 현황 요약',
      statItems: [
        { label: '복구 프로젝트', value: '1건', note: '한림대 PBL 배송 품질 분석 (ebook/)' },
        { label: '공개 첨부 자료', value: '11건', note: '이미지 · 영상 · 파이썬 · CSV · 문서' },
        { label: '보안 경계', value: '분리됨', note: '비공개 자료는 공개 페이지에 미노출' }
      ],
      featuredLabel: 'Featured Recovered Work',
      featuredTitle: '라스트마일 배송 품질이 와우 멤버십 해지에 미치는 영향',
      featuredDesc: '로컬 백업(netlify_site.zip)에서 복구된 12쪽 인터랙티브 분석 전자책, 61초 Motion Effect 영상, 시각화 5종 및 Python 검증 스크립트를 포트폴리오 구조에 통합했습니다.'
    },
    about: {
      sectionTitle: 'About',
      sectionSubtitle: '학업 배경, 관심 분야 및 기술 스택 — 허위 이력 없이 편집 가능한 구조로 구성했습니다.',
      identityLabel: '학업 정보',
      nameLabel: '이름',
      idLabel: '학번',
      affiliationLabel: '소속',
      bioLabel: '소개 (편집 필요)',
      focusLabel: '주요 탐구 영역',
      toolsLabel: '확인된 활용 도구',
      timelineLabel: '학업 타임라인',
      placeholderHint: 'src/data/profile.js 에서 실제 정보로 수정하세요.'
    },
    projects: {
      sectionTitle: 'Projects',
      sectionSubtitle: '카테고리 필터링, 상세 문서 보기, 프로젝트별 첨부 자료 열람을 지원합니다.',
      allCategories: '전체',
      viewDetails: '상세 및 자료 보기',
      openEbook: '전자책 새 창에서 열기',
      modalProblem: '문제 정의 및 범위',
      modalMethod: '분석 및 구현 방법',
      modalFindings: '확인된 주요 수치',
      modalLimitations: '명시된 한계점',
      modalResources: '연결된 공개 자료',
      emptyFilter: '선택한 카테고리에 해당하는 프로젝트가 없습니다.'
    },
    research: {
      sectionTitle: 'Research',
      sectionSubtitle: '실증적 질문, 데이터 출처, 통계 모형 및 분석 한계를 투명하게 기록합니다.',
      questionTitle: '핵심 연구 질문',
      questionBody: '배송 지연은 단순한 CS 비용 증가에 그치는가, 아니면 멤버십 이탈(해지)로까지 이어지는가? 그리고 무차별 쿠폰과 구조적 품질 투자(280건 상한제) 중 어느 정책의 ROI가 타당한가?',
      dataScopeTitle: '데이터 범위 및 출처',
      dataScopeItems: [
        '배송 20,000건 · 회원 8,000명 · 기사 3,000명 (한림대 PBL 가상 합성 데이터)',
        '복구 파일 reanalysis.py: 로지스틱 회귀 선형성 검정(LR p=0.77), 경쟁사 교호작용 검정, 경과일 3분위 층화 + IPW 성향점수 보정',
        '원본 CSV 미포함: 분석 코드는 복구되었으나 원본 CSV 파일은 아카이브에 포함되지 않아 재실행은 별도 CSV 필요'
      ],
      metricsTitle: '검증 로그 및 재분석 핵심 지표 (ebook/content.js 기준)',
      limitationsTitle: '방법론적 한계 (과장 없는 기록)',
      resourcesTitle: '연구 관련 공개 파일',
      upcomingTitle: '후속 연구 슬롯 (M2–M7 예정)',
      upcomingDesc: '새로운 학술 보고서나 데이터 분석 과제가 추가되면 이 영역에 동일한 형식으로 연결됩니다.'
    },
    motion: {
      sectionTitle: 'Motion',
      sectionSubtitle: '분석 결과를 시각적 서사로 압축한 모션 그래픽 및 미디어 상태 안내입니다.',
      videoTitle: 'Motion Effect Analysis (61s MP4)',
      videoDesc: '문제 제기 → 지연 요인 → 고객 반응 → 해지 연관성 → 정책 ROI → 실행 로드맵 순서의 61초 모션 분석 영상입니다.',
      interactiveLink: '단독 Motion Effect HTML 열기 (/ebook/motion.html)',
      unavailableTitle: '추가 모션 슬롯 (미등록 / 준비 중)',
      unavailableDesc: '아직 업로드되지 않은 영상·오디오 항목은 비활성 가짜 버튼 없이 상태만 명확히 표시합니다.'
    },
    gallery: {
      sectionTitle: 'Gallery',
      sectionSubtitle: '복구된 분석 시각화 플레이트(V1~V5) 및 인포그래픽을 반응형 그리드로 제공합니다.',
      allFilter: '전체',
      chartsFilter: '분석 차트 (V1~V5)',
      infographicFilter: '인포그래픽',
      videoStillFilter: '영상 포스터',
      emptyState: '해당 필터에 표시할 이미지가 없습니다.',
      zoomHint: '클릭하여 크게 보기'
    },
    archive: {
      sectionTitle: 'Archive',
      sectionSubtitle: '프로젝트 자료, 코드, 데이터 표, 문서 등을 폴더·형식별로 검색하고 미리보거나 다운로드할 수 있습니다.',
      searchPlaceholder: '파일명, 제목, 설명 검색...',
      allFolders: '전체 폴더',
      allTypes: '전체 형식',
      sortNewest: '최신순',
      sortName: '이름순 (A-Z)',
      sortSize: '크기순',
      publicNotice: '보안 원칙에 따라 공개(public)로 지정된 자료만 표시됩니다. 비공개(private) 자료는 노출되지 않습니다.',
      emptyState: '검색 조건에 맞는 공개 자료가 없습니다.'
    },
    contact: {
      sectionTitle: 'Contact',
      sectionSubtitle: '복사 기능과 메일 작성 연결을 제공합니다. 백엔드 서버가 없는 정적 사이트이므로 폼 제출은 로컬 메일 클라이언트를 통해 동작합니다.',
      copyEmail: '이메일 복사',
      copyGithub: 'GitHub 주소 복사',
      copied: '복사됨!',
      composeTitle: '메시지 초안 작성 (mailto 연결)',
      subjectLabel: '제목',
      messageLabel: '내용',
      sendBtn: '메일 앱으로 열기',
      staticNotice: '정적 사이트 안내: 현재 서버 DB가 연결되어 있지 않으므로 입력 내용은 온라인에 저장되지 않으며, 기본 메일 앱으로 전달됩니다.'
    },
    resource: {
      preview: '미리보기',
      play: '재생',
      download: '다운로드',
      previewUnsupported: '브라우저 직접 미리보기를 지원하지 않는 형식입니다. 다운로드하여 확인하세요.',
      noFileUploaded: '연결된 파일이 아직 업로드되지 않았습니다.',
      sizeUnknown: '크기 정보 없음',
      dateUnknown: '날짜 미상',
      visibilityPublic: 'Public (공개)',
      visibilityPrivate: 'Private (비공개)',
      close: '닫기',
      copyCode: '코드 복사',
      showingRows: 'CSV 상위 행 미리보기'
    }
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      research: 'Research',
      motion: 'Motion',
      gallery: 'Gallery',
      archive: 'Archive',
      contact: 'Contact'
    },
    controls: {
      langToggle: 'KO',
      langAria: 'Switch to Korean',
      themeToDark: 'Dark Mode',
      themeToLight: 'Light Mode',
      bgmPlay: 'Play Ambient',
      bgmPause: 'Mute Ambient',
      bgmNotice: 'Audio starts only on explicit user click per browser autoplay rules.',
      menuOpen: 'Open menu',
      menuClose: 'Close menu'
    },
    badges: {
      recovered: 'Recovered Baseline',
      placeholder: 'Editable Placeholder',
      synthetic: 'PBL Synthetic Dataset',
      publicOnly: 'Public Resources Only'
    },
    home: {
      eyebrow: 'M1 Academic Portfolio · Reconstructed Baseline',
      ctaProjects: 'Explore Projects',
      ctaArchive: 'Browse Resource Archive',
      ctaEbook: 'Open Recovered E-Book',
      quickStatsTitle: 'Recovery & Verification Snapshot',
      statItems: [
        { label: 'Recovered Project', value: '1', note: 'Hallym PBL Delivery Analysis (ebook/)' },
        { label: 'Public Resources', value: '11', note: 'Images · MP4 · Python · CSV · Docs' },
        { label: 'Security Boundary', value: 'Isolated', note: 'Private items excluded from public UI' }
      ],
      featuredLabel: 'Featured Recovered Work',
      featuredTitle: 'Does Last-Mile Delivery Delay Drive Membership Churn?',
      featuredDesc: 'Integrated from the recovered local archive (netlify_site.zip): a 12-page interactive flipbook report, 61s Motion Effect video, 5 visualization plates, and Python verification script.'
    },
    about: {
      sectionTitle: 'About',
      sectionSubtitle: 'Academic background, focus areas, and tools — structured with transparent editable placeholders.',
      identityLabel: 'Academic Identity',
      nameLabel: 'Name',
      idLabel: 'Student ID',
      affiliationLabel: 'Affiliation',
      bioLabel: 'Biography (Editable)',
      focusLabel: 'Core Focus Areas',
      toolsLabel: 'Verified Toolchain',
      timelineLabel: 'Academic Timeline',
      placeholderHint: 'Replace placeholders in src/data/profile.js with verified personal details.'
    },
    projects: {
      sectionTitle: 'Projects',
      sectionSubtitle: 'Filter by category, inspect structured case studies, and preview or download attached materials.',
      allCategories: 'All',
      viewDetails: 'View Details & Files',
      openEbook: 'Open Recovered E-Book',
      modalProblem: 'Problem & Scope',
      modalMethod: 'Data & Methodology',
      modalFindings: 'Verified Quantitative Findings',
      modalLimitations: 'Documented Limitations',
      modalResources: 'Attached Public Resources',
      emptyFilter: 'No projects match the selected category.'
    },
    research: {
      sectionTitle: 'Research',
      sectionSubtitle: 'Transparent documentation of research questions, data scope, statistical methods, and caveats.',
      questionTitle: 'Core Research Question',
      questionBody: 'Do delivery delays stop at CS overhead, or do they drive membership churn? And how does blanket couponing compare in ROI against structural capacity caps (280-stop limit)?',
      dataScopeTitle: 'Data Scope & Provenance',
      dataScopeItems: [
        '20,000 deliveries · 8,000 members · 3,000 riders (Hallym University PBL synthetic dataset)',
        'Recovered script reanalysis.py: Logistic regression linearity test (LR p=0.77), competitor interaction test, recency-tertile stratification + IPW weighting',
        'Note on raw CSV: Analysis code was recovered, while raw CSV tables were not bundled in netlify_site.zip'
      ],
      metricsTitle: 'Key Findings (from recovered ebook/content.js)',
      limitationsTitle: 'Methodological Limitations (Unembellished)',
      resourcesTitle: 'Public Research Artifacts',
      upcomingTitle: 'Upcoming Research Slot (M2–M7 Roadmap)',
      upcomingDesc: 'Reserved for future coursework reports, datasets, and notebooks without fabricated metrics.'
    },
    motion: {
      sectionTitle: 'Motion',
      sectionSubtitle: 'Motion graphics deliverables and transparent availability indicators.',
      videoTitle: 'Motion Effect Analysis (61s MP4)',
      videoDesc: '61-second animated narrative: problem framing → delay drivers → customer impact → churn odds → policy ROI → implementation roadmap.',
      interactiveLink: 'Open Standalone Motion HTML (/ebook/motion.html)',
      unavailableTitle: 'Future Motion Deliverable Slot (Unavailable)',
      unavailableDesc: 'Unpublished motion assets display clear unavailable states rather than inert or misleading buttons.'
    },
    gallery: {
      sectionTitle: 'Gallery',
      sectionSubtitle: 'Responsive visual plates (V1–V5) and strategy infographic recovered from the project archive.',
      allFilter: 'All',
      chartsFilter: 'Analysis Charts (V1–V5)',
      infographicFilter: 'Infographic',
      videoStillFilter: 'Video Poster',
      emptyState: 'No gallery items match this filter.',
      zoomHint: 'Click to inspect'
    },
    archive: {
      sectionTitle: 'Archive',
      sectionSubtitle: 'Browse project files by folder, category, or format with real-time search, preview, and download.',
      searchPlaceholder: 'Search filename, title, or description...',
      allFolders: 'All Folders',
      allTypes: 'All Types',
      sortNewest: 'Newest',
      sortName: 'Name (A-Z)',
      sortSize: 'Size',
      publicNotice: 'Only resources explicitly marked public are listed here. Private or draft items are filtered out.',
      emptyState: 'No public resources match your search criteria.'
    },
    contact: {
      sectionTitle: 'Contact',
      sectionSubtitle: 'Functional clipboard actions and mail client handoff. As a static site, no form data is stored on a backend server.',
      copyEmail: 'Copy Email',
      copyGithub: 'Copy GitHub URL',
      copied: 'Copied!',
      composeTitle: 'Compose Email Draft (mailto)',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      sendBtn: 'Open in Mail Client',
      staticNotice: 'Static Site Notice: Without a backend endpoint, messages are opened in your local mail client rather than saved online.'
    },
    resource: {
      preview: 'Preview',
      play: 'Play',
      download: 'Download',
      previewUnsupported: 'Direct browser preview is not supported for this format. Download the file to view it locally.',
      noFileUploaded: 'No file binary has been uploaded for this entry yet.',
      sizeUnknown: 'Size unknown',
      dateUnknown: 'Date unknown',
      visibilityPublic: 'Public',
      visibilityPrivate: 'Private',
      close: 'Close',
      copyCode: 'Copy Code',
      showingRows: 'CSV Preview'
    }
  }
};
