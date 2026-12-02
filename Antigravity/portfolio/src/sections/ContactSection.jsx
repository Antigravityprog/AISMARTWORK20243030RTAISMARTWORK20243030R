import React, { useState } from 'react';
import { CheckIcon, CopyIcon, ExternalLinkIcon } from '../components/Icons';
import { PROFILE } from '../data/profile';

export default function ContactSection({ lang, t }) {
  const [copiedKey, setCopiedKey] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch (_) {}
  };

  const handleOpenMailClient = (e) => {
    e.preventDefault();
    const mailto = `mailto:${encodeURIComponent(PROFILE.contact.email)}?subject=${encodeURIComponent(
      subject || '[Portfolio Inquiry]'
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">07 · {t.contact.sectionTitle}</span>
          <h2 className="section-title">{t.contact.sectionTitle}</h2>
          <p className="section-subtitle">{t.contact.sectionSubtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="card editorial-card">
            <div className="card-head-row">
              <h3>{lang === 'ko' ? '연락처 및 링크' : 'Direct Channels'}</h3>
              <span className="meta-chip chip-warn">{t.badges.placeholder}</span>
            </div>

            <div className="contact-item-list">
              <div className="contact-row">
                <div>
                  <span className="contact-label">Email</span>
                  <p className="contact-value">
                    <code>{PROFILE.contact.email}</code>
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleCopy('email', PROFILE.contact.email)}
                >
                  {copiedKey === 'email' ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                  <span>{copiedKey === 'email' ? t.contact.copied : t.contact.copyEmail}</span>
                </button>
              </div>

              <div className="contact-row">
                <div>
                  <span className="contact-label">GitHub</span>
                  <p className="contact-value">
                    <code>{PROFILE.contact.githubLabel}</code>
                  </p>
                </div>
                <div className="contact-row-btns">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleCopy('github', PROFILE.contact.githubUrl)}
                  >
                    {copiedKey === 'github' ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                    <span>{copiedKey === 'github' ? t.contact.copied : t.contact.copyGithub}</span>
                  </button>
                  <a
                    href={PROFILE.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                    aria-label="Open GitHub placeholder URL"
                  >
                    <ExternalLinkIcon size={14} />
                  </a>
                </div>
              </div>

              <div className="contact-row">
                <div>
                  <span className="contact-label">{lang === 'ko' ? '소속 / 위치' : 'Location'}</span>
                  <p className="contact-value">{PROFILE.contact.location[lang]}</p>
                </div>
              </div>
            </div>
          </div>

          <form className="card editorial-card contact-form" onSubmit={handleOpenMailClient}>
            <h3>{t.contact.composeTitle}</h3>
            <p className="hint-note">{t.contact.staticNotice}</p>

            <label className="form-field">
              <span>{t.contact.subjectLabel}</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={lang === 'ko' ? '문의 제목을 입력하세요' : 'Enter subject'}
              />
            </label>

            <label className="form-field">
              <span>{t.contact.messageLabel}</span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={lang === 'ko' ? '메시지 초안을 작성하세요' : 'Write your message draft'}
              />
            </label>

            <button type="submit" className="btn btn-primary">
              {t.contact.sendBtn}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
