import React from 'react';
import { DownloadIcon, ExternalLinkIcon, PlayIcon } from '../components/Icons';

export default function MotionSection({ motionResource, lang, t, onPreviewResource }) {
  return (
    <section id="motion" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">04 · {t.motion.sectionTitle}</span>
          <h2 className="section-title">{t.motion.sectionTitle}</h2>
          <p className="section-subtitle">{t.motion.sectionSubtitle}</p>
        </div>

        <div className="motion-grid">
          <article className="card motion-featured-card">
            {motionResource && motionResource.url ? (
              <>
                <div className="motion-player-wrap">
                  <video
                    src={motionResource.url}
                    poster={motionResource.posterUrl || undefined}
                    controls
                    preload="metadata"
                    className="motion-video"
                  >
                    {lang === 'ko'
                      ? '브라우저가 비디오 재생을 지원하지 않습니다.'
                      : 'Your browser does not support HTML5 video.'}
                  </video>
                </div>
                <div className="motion-card-body">
                  <div className="project-badges">
                    <span className="meta-chip chip-accent">{t.badges.recovered}</span>
                    <span className="meta-chip">MP4 · 2.86 MB</span>
                  </div>
                  <h3>{t.motion.videoTitle}</h3>
                  <p>{t.motion.videoDesc}</p>
                  <div className="motion-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onPreviewResource(motionResource)}
                    >
                      <PlayIcon size={15} />
                      <span>{lang === 'ko' ? '모달로 크게 보기' : 'Open Player Modal'}</span>
                    </button>
                    <a
                      href={motionResource.url}
                      download={motionResource.filename}
                      className="btn btn-primary btn-sm"
                    >
                      <DownloadIcon size={15} />
                      <span>{t.resource.download}</span>
                    </a>
                    <a
                      href="/ebook/motion.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <ExternalLinkIcon size={15} />
                      <span>{t.motion.interactiveLink}</span>
                    </a>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state-box">
                <p>{t.resource.noFileUploaded}</p>
              </div>
            )}
          </article>

          <article className="card editorial-card motion-unavailable-card">
            <span className="meta-chip chip-warn">
              {lang === 'ko' ? '미디어 미등록 (Unavailable)' : 'Media Unavailable'}
            </span>
            <h3>{t.motion.unavailableTitle}</h3>
            <p>{t.motion.unavailableDesc}</p>
            <div className="unavailable-box">
              <p>
                {lang === 'ko'
                  ? '상태: M4~M5 모션 프로젝트 파일이 아직 연결되지 않았습니다. Admin 준비 화면에서 실제 영상을 연결하면 이 영역에서 재생할 수 있습니다.'
                  : 'Status: No video asset attached yet for upcoming M4–M5 motion slots. Connect a file via the admin preparation workflow when ready.'}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
