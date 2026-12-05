import React from 'react';
import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import CONFIG from './data/config';

import useSound from './hooks/useSound';

import MobileHeader from './components/layout/MobileHeader';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import FloatingControls from './components/layout/FloatingControls';

import RainEffect from './components/features/RainEffect';
import Chatbot from './components/features/Chatbot';
import CommandPalette from './components/features/CommandPalette';
import GithubSection from './components/features/GithubSection';

import Hero from './components/sections/Hero';
import CapabilitiesSection from './components/sections/Capabilities';
import Projects from './components/sections/Projects';
import Stack from './components/sections/Stack';
import Education from './components/sections/Education';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';
import { GalleryPage, ToolsPage, useRoute } from './pages';
import Blog from './Blog';
import { blogRoutes } from './data/blog';

const NAV_ITEMS = [
  ['home', 'About', 'section'],
  ['capabilities', 'Capabilities', 'section'],
  ['projects', 'Projects', 'section'],
  ['experience', 'Experience', 'section'],
  ['education', 'Education', 'section'],
  ['stack', 'Stack', 'section'],
  ['github', 'GitHub', 'section'],
  ['tools', 'Tools', 'page'],
  ['blog', 'Blog', 'page'],
  ['gallery', 'Gallery', 'page'],
  ['contact', 'Contact', 'section'],
];


// Coordinates the homepage state, scroll tracking, preferences, and shared controls.
function PortfolioHome({ navigate }) {
  /* ======================================================
     GLOBAL STATE
     ====================================================== */

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [active, setActive] =
    useState('home');

  const [dark, setDark] =
    useState(
      () =>
        localStorage.getItem(
          'theme'
        ) === 'dark'
    );

  const [sound, setSound] =
    useState(
      () =>
        localStorage.getItem(
          'sound'
        ) !== 'off'
    );

  const [chat, setChat] =
    useState(false);

  const [palette, setPalette] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  const [copied, setCopied] =
    useState(false);

  const [rainEnabled, setRainEnabled] =
    useState(
      () =>
        localStorage.getItem(
          'rainEffect'
        ) !== 'off'
    );

  const [isRaining, setIsRaining] =
    useState(false);

  const play = useSound(sound);


  /* ======================================================
     THEME / SOUND / RAIN PREFERENCES
     ====================================================== */

  useEffect(() => {
    document.documentElement.dataset.theme =
      dark ? 'dark' : 'light';

    localStorage.setItem(
      'theme',
      dark ? 'dark' : 'light'
    );
  }, [dark]);

  useEffect(() => {
    localStorage.setItem(
      'sound',
      sound ? 'on' : 'off'
    );
  }, [sound]);

  useEffect(() => {
    localStorage.setItem(
      'rainEffect',
      rainEnabled ? 'on' : 'off'
    );
  }, [rainEnabled]);


  /* ======================================================
     RAIN
     ====================================================== */

  const handleRainChange =
    useCallback(
      (value) =>
        setIsRaining(value),
      []
    );


  /* ======================================================
     SCROLL PROGRESS
     ====================================================== */

  useEffect(() => {
    const handleScroll = () => {
      const documentHeight =
        document.documentElement
          .scrollHeight;

      const windowHeight =
        window.innerHeight;

      const scrollableHeight =
        documentHeight -
        windowHeight;

      const percentage =
        scrollableHeight > 0 ? Math.max(0, Math.min(100, window.scrollY / scrollableHeight * 100)) : 0;

      setProgress(percentage);
    };

    window.addEventListener(
      'scroll',
      handleScroll,
      {
        passive: true,
      }
    );

    return () =>
      window.removeEventListener(
        'scroll',
        handleScroll
      );
  }, []);


  /* ======================================================
     ACTIVE SECTION
     ====================================================== */

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      ticking = false;

      const marker =
        window.scrollY +
        window.innerHeight * 0.38;

      // Always determine the active item from the sections' actual
      // position in the document, rather than NAV_ITEMS order. This keeps
      // the left menu synchronized even if the menu and page are rearranged.
      const sections = NAV_ITEMS
        .filter(([, , type]) => type === 'section')
        .map(([id]) => document.getElementById(id))
        .filter(Boolean)
        .sort((a, b) => a.offsetTop - b.offsetTop);

      let current = sections[0]?.id || 'home';

      for (const section of sections) {
        if (marker >= section.offsetTop) {
          current = section.id;
        } else {
          break;
        }
      }

      setActive(current);
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(
          updateActive
        );
      }
    };

    updateActive();

    window.addEventListener(
      'scroll',
      handleScroll,
      {
        passive: true,
      }
    );

    window.addEventListener(
      'resize',
      handleScroll,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      );

      window.removeEventListener(
        'resize',
        handleScroll
      );
    };
  }, []);


  /* ======================================================
     KEYBOARD SHORTCUTS
     ====================================================== */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        (event.ctrlKey ||
          event.metaKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();

        setPalette(
          (value) => !value
        );
      }

      if (
        event.key === '/' &&
        !document.activeElement?.closest('input, textarea, select, [contenteditable=true]')
      ) {
        event.preventDefault();
        setPalette(true);
      }
    };

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
  }, []);


  /* ======================================================
     NAVIGATION
     ====================================================== */

  const handleNavigate = (id, type = 'section') => {
    setMenuOpen(false);
    play();
    if (type === 'page') {
      navigate(`/${id}`);
      return;
    }
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };


  /* ======================================================
     EMAIL
     ====================================================== */

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(
      CONFIG.email
    );

    setCopied(true);

    setTimeout(
      () => setCopied(false),
      1400
    );

    play();
  };


  /* ======================================================
     RENDER
     ====================================================== */

  return (
    <div
      className="site-shell boot-complete"
    >

      <RainEffect
        active={
          isRaining && rainEnabled
        }
      />

      <div
        className="scroll-progress"
        style={{
          width: `${progress}%`,
        }}
      />

      <MobileHeader
        dark={dark}
        menuOpen={menuOpen}
        onToggleTheme={() =>
          setDark((value) => !value)
        }
        onToggleMenu={() =>
          setMenuOpen((value) => !value)
        }
        play={play}
      />

      <Sidebar
        active={active}
        menuOpen={menuOpen}
        dark={dark}
        sound={sound}
        rainEnabled={rainEnabled}
        nav={NAV_ITEMS}
        onNavigate={handleNavigate}
        onToggleTheme={() =>
          setDark((value) => !value)
        }
        onToggleSound={() =>
          setSound((value) => !value)
        }
        onToggleRain={() =>
          setRainEnabled(
            (value) => !value
          )
        }
        onOpenPalette={() =>
          setPalette(true)
        }
        play={play}
      />

      <main>
        <Hero
          rainEnabled={rainEnabled}
          onRainChange={handleRainChange}
          onRainToggle={() =>
            setRainEnabled(
              (value) => !value
            )
          }
          copied={copied}
          onCopyEmail={copyEmail}
          play={play}
        />

        <CapabilitiesSection />

        <Projects />

        <Experience />

        <Education />

        <Stack />

        <GithubSection />

        <Contact
          copied={copied}
          onCopyEmail={copyEmail}
          play={play}
        />

        <Footer />
      </main>

      <FloatingControls
        chatOpen={chat}
        onToggleChat={() =>
          setChat((value) => !value)
        }
        onBackToTop={() =>
          window.scrollTo({
            top: 0,
            behavior: 'smooth',
          })
        }
        play={play}
      />

      {chat && (
        <Chatbot
          onClose={() =>
            setChat(false)
          }
        />
      )}

      {palette && (
        <CommandPalette
          onClose={() =>
            setPalette(false)
          }
          onChat={() =>
            setChat(true)
          }
          onTheme={() =>
            setDark((value) => !value)
          }
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}

// Selects the requested page and keeps browser metadata in sync with the route.
function App() {
  const { path, navigate } = useRoute();
  useEffect(() => {
    const blogMeta = blogRoutes.find(([route]) => `/${route}` === path);
    const page = blogMeta?.[1] || {
      '/tools': 'Tools',
      '/writing': 'Blog',
      '/gallery': 'Gallery'
    }[path];
    const title = page ? `${page} — Raymond Canela` : 'Raymond Canela — Data / Backend';
    const description = blogMeta?.[2] || (page ? `${page} by Raymond Canela — developer portfolio.` : 'Raymond Canela — Computer Science student focused on Data Engineering, Backend Development, and Cloud Computing.');
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  }, [path]);

  if (path === '/tools') return <ToolsPage />;
  if (path === '/writing' || path === '/blog' || path.startsWith('/blog/')) return <Blog path={path === '/writing' ? '/blog' : path} />;
  if (path === '/gallery') return <GalleryPage />;

  return <PortfolioHome navigate={navigate} />;
}

export default App;
