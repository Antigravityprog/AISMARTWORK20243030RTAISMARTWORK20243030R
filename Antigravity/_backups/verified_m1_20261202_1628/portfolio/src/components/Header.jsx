import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import { CloseIcon, MenuIcon, MoonIcon, MusicIcon, SunIcon } from './Icons';

const NAV_IDS = ['home', 'about', 'projects', 'research', 'motion', 'gallery', 'archive', 'contact'];

export default function Header({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  bgmPlaying,
  bgmVolume,
  onToggleBgm,
  onChangeBgmVolume,
  activeSection,
  t
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="brand-link" aria-label={PROFILE.brandMark}>
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">{PROFILE.brandMark}</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeSection === id ? 'is-active' : ''}`}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          <div className="bgm-group">
            <button
              type="button"
              className={`control-pill ${bgmPlaying ? 'is-playing' : ''}`}
              onClick={onToggleBgm}
              aria-pressed={bgmPlaying}
              title={t.controls.bgmNotice}
              aria-label={bgmPlaying ? t.controls.bgmPause : t.controls.bgmPlay}
            >
              <MusicIcon size={15} />
              <span className="control-label-sm">{bgmPlaying ? 'ON' : 'BGM'}</span>
            </button>
            {bgmPlaying && (
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={bgmVolume}
                onChange={(e) => onChangeBgmVolume(parseFloat(e.target.value))}
                className="bgm-slider"
                aria-label="Ambient audio volume"
              />
            )}
          </div>

          <button
            type="button"
            className="control-pill"
            onClick={onToggleLang}
            aria-label={t.controls.langAria}
          >
            {t.controls.langToggle}
          </button>

          <button
            type="button"
            className="control-pill icon-only"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.controls.themeToLight : t.controls.themeToDark}
            title={theme === 'dark' ? t.controls.themeToLight : t.controls.themeToDark}
          >
            {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.controls.menuClose : t.controls.menuOpen}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-nav" aria-label="Mobile navigation">
          <div className="container mobile-nav-list">
            {NAV_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={handleNavClick}
                className={`mobile-nav-link ${activeSection === id ? 'is-active' : ''}`}
              >
                {t.nav[id]}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
