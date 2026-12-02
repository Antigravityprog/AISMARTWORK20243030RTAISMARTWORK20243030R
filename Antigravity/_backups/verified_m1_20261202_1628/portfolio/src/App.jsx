import React, { useEffect, useMemo, useState } from 'react';
import AdminWorkspace from './admin/AdminWorkspace';
import FilePreviewModal from './components/FilePreviewModal';
import Header from './components/Header';
import LightboxModal from './components/LightboxModal';
import ProjectDetailModal from './components/ProjectDetailModal';
import { UI_TEXT } from './data/i18n';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import { INITIAL_RESOURCES } from './data/resources';
import AboutSection from './sections/AboutSection';
import ArchiveSection from './sections/ArchiveSection';
import ContactSection from './sections/ContactSection';
import GallerySection from './sections/GallerySection';
import HomeSection from './sections/HomeSection';
import MotionSection from './sections/MotionSection';
import ProjectsSection from './sections/ProjectsSection';
import ResearchSection from './sections/ResearchSection';
import { bgmController } from './services/bgmAudio';
import { getPublicResources } from './services/fileResourceUtils';

function checkIsAdminRoute() {
  if (typeof window === 'undefined') return false;
  const { pathname, hash, search } = window.location;
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return true;
  if (hash === '#/admin' || hash.startsWith('#/admin/')) return true;
  const params = new URLSearchParams(search);
  return params.get('admin') === '1';
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_lang');
      return saved === 'en' ? 'en' : 'ko';
    } catch {
      return 'ko';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdminRoute);
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewResource, setPreviewResource] = useState(null);
  const [lightboxState, setLightboxState] = useState({ items: [], index: 0, open: false });
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [bgmVolume, setBgmVolume] = useState(0.25);

  const t = UI_TEXT[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem('portfolio_theme', theme);
      localStorage.setItem('portfolio_lang', lang);
    } catch (_) {}
  }, [theme, lang]);

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(checkIsAdminRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (isAdminRoute) return undefined;
    const sectionIds = ['home', 'about', 'projects', 'research', 'motion', 'gallery', 'archive', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isAdminRoute]);

  const publicResources = useMemo(() => getPublicResources(resources), [resources]);
  const featuredProject = PROJECTS[0];
  const researchResources = useMemo(
    () =>
      publicResources.filter(
        (r) =>
          r.projectId === featuredProject.id &&
          ['Data & Scripts', 'Reports & Docs'].includes(r.category)
      ),
    [publicResources, featuredProject.id]
  );
  const motionResource = useMemo(
    () => publicResources.find((r) => r.fileType === 'video') || null,
    [publicResources]
  );
  const galleryImages = useMemo(
    () => publicResources.filter((r) => r.fileType === 'image'),
    [publicResources]
  );

  const handleToggleLang = () => setLang((prev) => (prev === 'ko' ? 'en' : 'ko'));
  const handleToggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleToggleBgm = () => {
    if (bgmPlaying) {
      bgmController.stop();
      setBgmPlaying(false);
    } else {
      const started = bgmController.start();
      if (started) {
        bgmController.setVolume(bgmVolume);
        setBgmPlaying(true);
      }
    }
  };

  const handleChangeBgmVolume = (val) => {
    setBgmVolume(val);
    bgmController.setVolume(val);
  };

  const handleExitAdmin = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
  };

  if (isAdminRoute) {
    return (
      <>
        <AdminWorkspace
          resources={resources}
          setResources={setResources}
          projects={PROJECTS}
          lang={lang}
          onToggleLang={handleToggleLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          t={t}
          onPreviewResource={(res) => setPreviewResource(res)}
          onExitAdmin={handleExitAdmin}
        />
        <FilePreviewModal
          resource={previewResource}
          lang={lang}
          t={t}
          onClose={() => setPreviewResource(null)}
        />
      </>
    );
  }

  const projectResources = selectedProject
    ? publicResources.filter((r) => r.projectId === selectedProject.id)
    : [];

  return (
    <div className="app-root">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        bgmPlaying={bgmPlaying}
        bgmVolume={bgmVolume}
        onToggleBgm={handleToggleBgm}
        onChangeBgmVolume={handleChangeBgmVolume}
        activeSection={activeSection}
        t={t}
      />

      <main id="main-content">
        <HomeSection
          lang={lang}
          t={t}
          featuredProject={featuredProject}
          onOpenProject={setSelectedProject}
          publicCount={publicResources.length}
        />

        <AboutSection lang={lang} t={t} />

        <ProjectsSection
          projects={PROJECTS}
          publicResources={publicResources}
          lang={lang}
          t={t}
          onSelectProject={setSelectedProject}
        />

        <ResearchSection
          project={featuredProject}
          researchResources={researchResources}
          lang={lang}
          t={t}
          onPreviewResource={(res) => setPreviewResource(res)}
        />

        <MotionSection
          motionResource={motionResource}
          lang={lang}
          t={t}
          onPreviewResource={(res) => setPreviewResource(res)}
        />

        <GallerySection
          imageResources={galleryImages}
          lang={lang}
          t={t}
          onOpenLightbox={(items, index) => setLightboxState({ items, index, open: true })}
        />

        <ArchiveSection
          publicResources={publicResources}
          lang={lang}
          t={t}
          onPreviewResource={(res) => setPreviewResource(res)}
        />

        <ContactSection lang={lang} t={t} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            {PROFILE.affiliation[lang]} · {PROFILE.name[lang]}
          </p>
          <p className="footer-note">
            {lang === 'ko'
              ? 'M1 정적 포트폴리오 베이스라인 · React + Vite · Netlify Static Ready'
              : 'M1 Static Portfolio Baseline · React + Vite · Netlify Static Ready'}
          </p>
        </div>
      </footer>

      <ProjectDetailModal
        project={selectedProject}
        resources={projectResources}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
        onPreviewResource={(res) => setPreviewResource(res)}
      />

      <FilePreviewModal
        resource={previewResource}
        lang={lang}
        t={t}
        onClose={() => setPreviewResource(null)}
      />

      <LightboxModal
        item={lightboxState.open ? lightboxState.items[lightboxState.index] : null}
        lang={lang}
        t={t}
        hasMultiple={lightboxState.items.length > 1}
        onClose={() => setLightboxState({ items: [], index: 0, open: false })}
        onPrev={() =>
          setLightboxState((prev) => ({
            ...prev,
            index: (prev.index - 1 + prev.items.length) % prev.items.length
          }))
        }
        onNext={() =>
          setLightboxState((prev) => ({
            ...prev,
            index: (prev.index + 1) % prev.items.length
          }))
        }
      />
    </div>
  );
}
