import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

// Layout
import { Header } from './components/layout/Header';
import { MenuPanel } from './components/layout/MenuPanel';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './features/home/ResumeModal';
import { SearchOverlay } from './features/search/SearchOverlay';

// Pages
import { HomePage } from './features/home/HomePage';

// Providers
import { LanguageProvider } from './context/LanguageContext';
import { UiProvider, type UiContextType } from './context/UiContext';

// Content pages are code-split so the home bundle stays light
const PromptsPage = lazy(() => import('./features/prompts/PromptsPage'));
const PromptDetailPage = lazy(() => import('./features/prompts/PromptDetailPage'));
const BlogListPage = lazy(() => import('./features/blog/BlogListPage'));
const BlogPostPage = lazy(() => import('./features/blog/BlogPostPage'));

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center">
    <p className="handwritten animate-pulse text-2xl text-ink-soft/70">loading…</p>
  </div>
);

const NotFoundPage = () => (
  <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
    <p className="section-kicker">404</p>
    <h1 className="section-title">This page isn't here.</h1>
    <p className="mt-3 text-[15px] text-ink-soft">The link may be old, or the address has a typo.</p>
    <Link to="/" className="btn-primary mt-7">
      ← Back home
    </Link>
  </main>
);

// Scrolls to hash targets after route changes; plain route changes go to top.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
};

const AppShell = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { pathname } = useLocation();

  // Only flips once, when the page passes 600px, so scrolling does not re-render the app
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Ctrl/Cmd+K search shortcut
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Close overlays when navigating
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const uiValue: UiContextType = { setResumeOpen, setSearchOpen, setMenuOpen };

  return (
    <UiProvider value={uiValue}>
      <div className="page-glow min-h-screen overflow-x-clip text-ink selection:bg-[var(--green)] selection:text-white">
        <Header
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          setIsResumeOpen={setResumeOpen}
          setIsSearchOpen={setSearchOpen}
        />

        <AnimatePresence>
          {menuOpen && <MenuPanel setMenuOpen={setMenuOpen} setIsResumeOpen={setResumeOpen} />}
        </AnimatePresence>

        <AnimatePresence>
          {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
        </AnimatePresence>

        <ScrollManager />

        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/prompts" element={<PromptsPage />} />
            <Route path="/prompts/:slug" element={<PromptDetailPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        <Footer />

        {/* Floating scroll-to-top */}
        <AnimatePresence>
          {scrolled && (
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="icon-button fixed end-5 bottom-5 z-40 size-11"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={17} />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {resumeOpen && <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />}
        </AnimatePresence>
      </div>
    </UiProvider>
  );
};

const App = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
