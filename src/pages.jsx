import React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import tools from './data/tools';
import gallery from './data/gallery';

const [tracker, nextTool] = tools;

// Displays the tools catalogue using the shared portfolio data.
export function ToolsPage() {
  return (
    <div className="standalone-page">
      <div className="standalone-grid" />
      <header className="standalone-header">
        <span className="standalone-index">01 / TOOLS</span>
        <a href="/" className="back-link">← Back to portfolio</a>
      </header>
      <main className="standalone-content">
        <p className="eyebrow">Things I build</p>
        <h1>Tools</h1>
        <p className="standalone-lede">Small, practical software projects built to solve problems I actually have — with the rough edges left visible on purpose.</p>
        <article className="tool-feature tool-feature-clean">
          <div className="tool-feature-topline">
            <span>01 · PERSONAL SOFTWARE</span>
            <span className="tool-status"><i /> LIVE</span>
          </div>
          <div className="tool-feature-body">
            <div>
              <h2>
                {tracker.title}
              </h2>
              <p>
                {tracker.description}
              </p>
              <div className="standalone-tags">
                {tracker.tags.map(tag => <span key={tag}>
                  {tag}
                </span>)}
              </div>
              <div className="tool-actions">
                <a
                  className="standalone-cta"
                  href={tracker.href}
                  target="_blank"
                  rel="noreferrer"
                >Open live app ↗</a>
                <a className="text-cta" href="/">See portfolio notes</a>
              </div>
            </div>
            <div className="tool-mini-preview" aria-hidden="true">
              <span>APPLYTRACK</span>
              <b>12</b>
              <small>applications this week</small>
              <div className="tool-mini-bars">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </article>
        <div className="coming-card">
          <span>02+</span>
          <div>
            <strong>
              {nextTool.title}
            </strong>
            <p>
              {nextTool.description}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

const GALLERY_ITEMS = gallery.map((item) => ({ ...item, src: item.media || item.image }));

// Filters creative work and manages the accessible image/video lightbox.
export function GalleryPage() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  const filtered = useMemo(
    () => filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.type === filter),
    [filter]
  );

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button')?.focus();
    const trap = event => {
      if (event.key !== 'Tab') return;
      const items = [...(dialogRef.current?.querySelectorAll('button, video[controls], a[href], [tabindex="0"]') || [])];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
      else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', trap);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', trap);
      triggerRef.current?.focus();
    };
  }, [selected]);

  return (
    <div className="standalone-page gallery-page">
      <div className="standalone-grid" />
      <header className="standalone-header">
        <span className="standalone-index">03 / GALLERY</span>
        <a href="/" className="back-link">← Back to portfolio</a>
      </header>
      <main className="standalone-content gallery-content">
        <div className="gallery-page-heading">
          <div>
            <p className="eyebrow">Art / illustration / motion</p>
            <h1>Gallery</h1>
            <p className="standalone-lede">A quieter side of the portfolio — drawings, studies, edits, and visual experiments made outside of code.</p>
          </div>
          <div className="gallery-stat">
            <strong>
              {GALLERY_ITEMS.length}
            </strong>
            <span>pieces</span>
          </div>
        </div>

        <div className="gallery-toolbar" role="group" aria-label="Filter gallery">
          {['all', 'art', 'video'].map((option) => (
            <button
              key={option}
              className={filter === option ? 'active' : ''}
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option === 'all' ? 'Everything' : option === 'art' ? 'Artwork' : 'Motion'}
            </button>
          ))}
          <span>{filtered.length} shown</span>
        </div>

        <div className="mixed-gallery-grid">
          {filtered.map((item) => (
            <button
              className={`media-card media-card-${item.type}`}
              key={item.number}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelected(item);
              }}
              aria-label={`Open ${item.title}`}
            >
              <div className="media-frame">
                {item.type === 'video' ? (
                  <>
                    <img
                      className="media-poster"
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                    />
                    <video
                      className="media-video"
                      src={item.media}
                      poster={item.image}
                      muted
                      playsInline
                      loop
                      preload="none"
                      aria-hidden="true"
                      onMouseEnter={(e) => e.currentTarget.play().catch(() => { })}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                    />
                    <span className="media-play">▶</span>
                  </>
                ) : (
                  <img src={item.image} alt={item.alt} loading="lazy" />
                )}
                {item.isNew && <span className="media-new">NEW</span>}
                <span className="art-index">
                  {item.number}
                </span>
                <span className="art-tape" />
              </div>
              <div className="art-meta">
                <span>
                  {item.category}
                </span>
                <strong>
                  {item.title}
                </strong>
              </div>
            </button>
          ))}
        </div>
      </main>

      {selected && (
        <div
          className="lightbox"
          onMouseDown={() => setSelected(null)}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div className="lightbox-inner lightbox-media" onMouseDown={(event) => event.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
            {selected.type === 'video' ? (
              <video
                src={selected.media}
                poster={selected.image}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img src={selected.image} alt={selected.alt} />
            )}
            <div>
              <span>{selected.number} · {selected.category}</span>
              <strong>
                {selected.title}
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Tracks browser navigation without adding a routing dependency.
export function useRoute() {
  // Normalizes trailing slashes so route comparisons stay consistent.
  const getPath = () => window.location.pathname.replace(/\/+$/, '') || '/';
  const [path, setPath] = useState(getPath);
  useEffect(() => {
    const onPop = () => setPath(getPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  // Updates browser history and resets the scroll position for a new page.
  const navigate = (next) => {
    window.history.pushState({}, '', next);
    setPath(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  return { path, navigate };
}
