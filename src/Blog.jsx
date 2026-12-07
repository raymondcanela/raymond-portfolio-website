import React, { useEffect, useState } from 'react';
import CONFIG from './data/config';
import posts, { getVisiblePosts } from './data/blog';
import './blog.css';
import EntryEffect from './components/blog/EntryEffect';
import './blog-effects.css';

const groups = [
  {
    id: 'college',
    number: '01',
    title: 'The college years',
    note: 'Four years of learning'
  },
  {
    id: 'ojt',
    number: '02',
    title: 'On-the-job training',
    note: 'From theory to practice'
  },
  {
    id: 'reflection',
    number: '03',
    title: 'Looking back',
    note: 'The lessons I carry forward'
  },
];

// Estimates minutes from article body text at 200 words per minute.
function readingTime(post) {
  const sectionText = post.sections.flatMap(section => section.paragraphs).join(' ').trim();
  const wordCount = sectionText.split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

// Formats journal counts with a leading zero for the editorial design.
const formatCount = count => String(count).padStart(2, '0');

// Builds an article URL from its stable slug.
const postUrl = post => `/blog/${post.slug}`;

// Renders journal navigation and highlights the current page.
function BlogHeader({ path, dark, toggleTheme }) {
  const links = [['/blog', 'Journal'], ['/blog/about', 'About'], ['/blog/contact', 'Contact']];

  return (
    <header className="blog-header">
      <div className="blog-header-top">
        <a className="blog-brand" href="/blog">
          <span className="blog-brand-mark">RC<span>.</span></span>
          <span>
            Raymond Canela
            <small>STUDENT JOURNAL</small>
          </span>
        </a>
        <a className="blog-portfolio-link" href="/">← Portfolio</a>
      </div>

      <div className="blog-nav-row">
        <nav aria-label="Blog navigation">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={
                path === href || (href === '/blog' && posts.some(post => postUrl(post) === path))
                  ? 'page'
                  : undefined
              }
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          className="blog-theme"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
          data-dark={dark}
        >
          <span className="blog-theme-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {dark ? (
                <><circle cx="12" cy="12" r="4" /><path d="M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.5 6.5M17.5 17.5L19 19M5 19L6.5 17.5M17.5 6.5L19 5" /></>
              ) : (
                <path d="M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14.1Z" />
              )}
            </svg>
          </span>
          <span className="blog-theme-label">{dark ? 'Light' : 'Dark'}</span>
          <span className="blog-theme-track" aria-hidden="true"><span /></span>
        </button>
      </div>
    </header>
  );
}

// Provides persistent links at the bottom of the journal.
function BlogFooter() {
  return (
    <footer className="blog-footer">
      <div>
        <span className="blog-kicker">END OF PAGE / KEEP EXPLORING</span>
        <p>
          Learning in progress
          <span aria-hidden="true">.</span>
        </p>
      </div>

      <nav aria-label="Blog footer">
        <a href="/blog">Journal</a>
        <a href="/blog/about">About</a>
        <a href="/blog/contact">Contact</a>
        <a href="/">Portfolio ↗</a>
      </nav>

      <small>
        © {new Date().getFullYear()} {CONFIG.name} · Built with React
      </small>
    </footer>
  );
}

// Renders a single article image with an optional caption.
function EntryFigure({ figure, featured = false }) {
  if (!figure?.src) return null;

  return (
    <figure className={`blog-entry-figure${featured ? ' blog-entry-figure-featured' : ''}`}>
      <img src={figure.src} alt={figure.alt || ''} loading="lazy" />
      {figure.caption ? <figcaption>{figure.caption}</figcaption> : null}
    </figure>
  );
}

// Renders an article summary linking to its full entry.
function PostCard({ post }) {
  return (
    <article className="blog-card">
      <a className="blog-card-link" href={postUrl(post)}>
        <div className="blog-card-top">
          <span>{post.number} / {post.chapter}</span>
          <span aria-hidden="true">↗</span>
        </div>

        <EntryEffect slug={post.slug} />

        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>

        <div className="blog-tags">
          {post.tags.map(tag => <span key={tag}>{tag}</span>)}
        </div>

        <div className="blog-card-bottom">
          <span>Read entry →</span>
          <span>{readingTime(post)} min read</span>
        </div>
      </a>
    </article>
  );
}

// Shows the chronological archive and its entry counts.
function BlogHome() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const visible = getVisiblePosts(category, query);

  // Reset both controls so the complete archive becomes visible again.
  const clearFilters = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <>
      <section className="blog-hero">
        <div className="blog-hero-copy">
          <span className="blog-kicker">02 / BLOG · THE STUDENT YEARS</span>
          <h1>
            My Computer
            <br />
            Science <em>journey.</em>
          </h1>
          <p>
            From my first lines of code to thesis development and hands-on IT training.
            A personal record of the things I learned, the challenges I faced, and the work
            that shaped my direction.
          </p>
          <a className="blog-primary" href="#journal">
            Explore the journal <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="blog-cover" aria-label={`Journal contents: ${posts.length} entries`}>
          <div className="blog-cover-top">
            <span>FIELD NOTES</span>
            <span>VOL. 01</span>
          </div>

          <div className="blog-cover-art" aria-hidden="true">
            <svg viewBox="0 0 260 205" fill="none">
              <path d="M24 24H236V181H24Z" stroke="currentColor" strokeWidth=".7" strokeDasharray="3 5" />
              <path d="M39 149H83V111H127V73H171V35H221" stroke="currentColor" strokeWidth="1.6" />
              <path d="M39 165H221M39 35V165" stroke="currentColor" opacity=".35" />
              <g fill="currentColor">
                <circle cx="39" cy="149" r="4" />
                <circle cx="83" cy="111" r="4" />
                <circle cx="127" cy="73" r="4" />
                <circle cx="171" cy="35" r="4" />
                <circle cx="221" cy="35" r="5" />
              </g>
              <g fill="currentColor" fontSize="8" fontFamily="monospace">
                <text x="39" y="180">01</text>
                <text x="83" y="180">02</text>
                <text x="127" y="180">03</text>
                <text x="171" y="180">04</text>
                <text x="209" y="180">OJT</text>
              </g>
            </svg>
          </div>

          <div className="blog-cover-bottom">
            <strong>{formatCount(posts.length)}</strong>
            <span>
              ENTRIES
              <br />
              ONE ONGOING JOURNEY
            </span>
          </div>
        </div>
      </section>

      <section className="blog-summary" aria-label="Journal overview">
        <div>
          <strong>{formatCount(posts.filter(post => post.category === 'college').length)}</strong>
          <span>Academic years</span>
        </div>
        <div>
          <strong>{formatCount(posts.filter(post => post.category === 'ojt').length)}</strong>
          <span>OJT entries</span>
        </div>
        <div>
          <strong>{formatCount(posts.filter(post => post.category === 'reflection').length)}</strong>
          <span>Final reflection</span>
        </div>
        <div>
          <strong>CS</strong>
          <span>Student journal</span>
        </div>
      </section>

      <section className="blog-archive" id="journal">
        <div className="blog-section-top">
          <div>
            <span className="blog-kicker">THE ARCHIVE / IN CHRONOLOGICAL ORDER</span>
            <h2>Journal entries</h2>
          </div>
          <span className="blog-kicker" aria-live="polite">
            {formatCount(visible.length)} OF {formatCount(posts.length)} ENTRIES
          </span>
        </div>

        <div className="blog-toolbar">
          <div className="blog-filters" role="group" aria-label="Filter journal entries">
            {[
              ['all', 'All entries'],
              ['college', 'College'],
              ['ojt', 'OJT'],
              ['reflection', 'Reflection']
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={category === id}
                onClick={() => setCategory(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <label className="blog-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search entries"
              aria-label="Search journal entries"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
          </label>
        </div>

        {groups.map(group => {
          const entries = visible.filter(post => post.category === group.id);

          return entries.length ? (
            <section key={group.id} className="blog-group" aria-labelledby={`group-${group.id}`}>
              <div className="blog-group-heading">
                <h2 id={`group-${group.id}`}>
                  <span>{group.number} /</span>
                  {group.title}
                </h2>
                <span>{group.note}</span>
              </div>

              <div className="blog-card-grid">
                {entries.map(post => <PostCard key={post.slug} post={post} />)}
              </div>
            </section>
          ) : null;
        })}

        {!visible.length && (
          <div className="blog-empty">
            <h3>No matching entries.</h3>
            <p>Try a different search or category.</p>
            <button type="button" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </section>
    </>
  );
}

// Renders an entry, section links, and neighboring entries.
function BlogArticle({ post }) {
  const index = posts.indexOf(post);
  // The array is chronological, so neighboring indices give adjacent articles.
  const previous = posts[index - 1];
  const next = posts[index + 1];

  return (
    <article className="blog-article">
      <a href="/blog#journal" className="blog-back">← All entries</a>

      <header className="blog-article-heading">
        <span className="blog-kicker">ENTRY {post.number} / {post.chapter}</span>
        <h1>
          {post.title}
          <em>.</em>
        </h1>
        <p>{post.excerpt}</p>

        <div className="blog-byline">
          <img src="/assets/raymond-canela-halftone.png" alt="" />
          <span>
            <strong>{CONFIG.name}</strong>
            <small>COMPUTER SCIENCE STUDENT</small>
          </span>
          <span className="blog-reading">{readingTime(post)} MIN READ</span>
        </div>
      </header>

      <div className="blog-article-layout">
        <aside className="blog-article-contents">
          <span className="blog-kicker">IN THIS ENTRY</span>
          <nav aria-label="Article contents">
            {post.sections.map((section, i) => (
              <a key={section.heading} href={`#part-${i + 1}`}>
                {String(i + 1).padStart(2, '0')} / {section.heading}
              </a>
            ))}
          </nav>

          <div className="blog-tags">
            {post.tags.map(tag => <span key={tag}>{tag}</span>)}
          </div>
        </aside>

        <div className="blog-prose">
          {post.draft && (
            <p className="blog-draft-note">
              Personal draft · Course sequence and project examples are provisional and will be
              checked against my academic records.
            </p>
          )}

          <EntryFigure figure={post.coverImage} featured />

          {post.sections.map((section, i) => (
            <section key={section.heading} id={`part-${i + 1}`}>
              <h2>{section.heading}</h2>
              <EntryFigure figure={section.image} />
              {section.paragraphs.map((paragraph, j) => <p key={j}>{paragraph}</p>)}
            </section>
          ))}

          <blockquote>
            <span className="blog-kicker">LESSON TO CARRY FORWARD</span>
            <p>{post.takeaway}</p>
          </blockquote>
        </div>
      </div>

      <nav className="blog-pagination" aria-label="Adjacent entries">
        {previous ? (
          <a href={postUrl(previous)}>
            <span>← PREVIOUS / {previous.chapter}</span>
            <strong>{previous.title}</strong>
          </a>
        ) : (
          <a href="/blog#journal">
            <span>← JOURNAL</span>
            <strong>All entries</strong>
          </a>
        )}

        {next ? (
          <a href={postUrl(next)}>
            <span>NEXT / {next.chapter} →</span>
            <strong>{next.title}</strong>
          </a>
        ) : (
          <a href="/blog#journal">
            <span>BACK TO JOURNAL →</span>
            <strong>Explore all entries</strong>
          </a>
        )}
      </nav>
    </article>
  );
}

// Introduces the author and the purpose of the student journal.
function BlogAbout() {
  return (
    <section className="blog-info">
      <span className="blog-kicker">ABOUT / THE PERSON BEHIND THE JOURNAL</span>
      <h1>Behind the <em>notes.</em></h1>
      <p className="blog-info-lede">
        I&apos;m {CONFIG.name}, a fourth-year BS Computer Science student interested in
        data engineering, backend development, and cloud computing.
      </p>

      <div className="blog-about-grid">
        <div className="blog-author">
          <img src="/assets/raymond-canela-profile-original.jpg" alt={`Portrait of ${CONFIG.name}`} />
          <span className="blog-kicker">RC / AUTHOR</span>
          <h2>{CONFIG.name}</h2>
          <p>BS Computer Science<br />Bacoor, Cavite, Philippines</p>
        </div>

        <div className="blog-prose">
          <h2>Why this blog exists</h2>
          <p>
            This journal documents my growth as a Computer Science student, from the foundations
            of programming to my fourth-year thesis and on-the-job training. It is a final project
            for my studies and a place to reflect on the technical and personal lessons along the way.
          </p>

          <h2>What I am working toward</h2>
          <p>
            My ongoing thesis project, TaskUp, focuses on web-based task management and scheduling
            for hybrid teams. My practical training at Digital Automated Systems Inc. has involved
            technical support, database handling, documentation, and software troubleshooting.
          </p>
          <p>
            Beyond academic work, I enjoy exploring how data, backend systems, and cloud
            technologies fit together to solve practical problems.
          </p>
          <a className="blog-primary" href="/blog#journal">Read my journey →</a>
        </div>
      </div>
    </section>
  );
}

// Uses existing portfolio contact details without collecting visitor data.
function BlogContact() {
  return (
    <section className="blog-info">
      <span className="blog-kicker">CONTACT / OPEN A CONVERSATION</span>
      <h1>Let&apos;s <em>connect.</em></h1>
      <p className="blog-info-lede">
        Questions about my Computer Science journey, thesis, internship, or personal projects?
        Feel free to reach out.
      </p>

      <div className="blog-contact-grid">
        <div className="blog-contact-card">
          <span className="blog-kicker">01 / EMAIL</span>
          <h2>Send a message</h2>
          <p>For feedback, academic questions, and professional inquiries.</p>
          <a className="blog-contact-email" href={`mailto:${CONFIG.email}`}>
            {CONFIG.email}
          </a>
          <a className="blog-primary" href={`mailto:${CONFIG.email}?subject=Computer%20Science%20Journal`}>
            Open email app ↗
          </a>
          <small>Opens your email application; no information is stored by this website.</small>
        </div>

        <div className="blog-contact-card">
          <span className="blog-kicker">02 / ELSEWHERE</span>
          <h2>Find my work</h2>
          <p>Explore my development projects and professional profile.</p>
          <a className="blog-contact-row" href={CONFIG.githubUrl} target="_blank" rel="noreferrer">
            GitHub <span>↗</span>
          </a>
          <a className="blog-contact-row" href={CONFIG.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn <span>↗</span>
          </a>
          <a className="blog-contact-row" href="/">Portfolio <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}

// Chooses a journal page and shares the portfolio theme preference.
export default function Blog({ path }) {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  // Persist the theme across the blog and the main portfolio.
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, [dark]);

  // Scroll to article sections after React has rendered the requested page.
  useEffect(() => {
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView();
    }
  }, [path]);

  const post = posts.find(entry => postUrl(entry) === path);
  let page;

  if (post) {
    page = <BlogArticle post={post} />;
  } else if (path === '/blog/about') {
    page = <BlogAbout />;
  } else if (path === '/blog/contact') {
    page = <BlogContact />;
  } else if (path === '/blog') {
    page = <BlogHome />;
  } else {
    page = (
      <section className="blog-info">
        <h1>Page not found.</h1>
        <a className="blog-primary" href="/blog">Back to journal →</a>
      </section>
    );
  }

  return (
    <div className="blog-shell">
      <a href="#blog-main" className="blog-skip">Skip to content</a>
      <BlogHeader path={path} dark={dark} toggleTheme={() => setDark(value => !value)} />
      <main id="blog-main" className="blog-main">
        {page}
      </main>
      <BlogFooter />
    </div>
  );
}
