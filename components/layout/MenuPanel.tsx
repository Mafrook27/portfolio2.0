import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Eye, Github, Linkedin } from 'lucide-react';

import { languages, useLanguage } from '../../context/LanguageContext';
import { resume } from '../../lib/resume';
import { GITHUB_LINK, LINKEDIN_LINK } from '../../lib/contact';
import { getNavLinks, sectionHref } from './navLinks';

interface MenuPanelProps {
  setMenuOpen: (open: boolean) => void;
  setIsResumeOpen: (open: boolean) => void;
}

const sectionLabel = 'mb-1.5 px-1 text-[10px] font-bold tracking-[0.16em] text-ink-soft/70 uppercase';

// The phone menu: pages, resume, LinkedIn and GitHub, and the language.
// A compact card under the navigation bar, the same width and look as search.
export const MenuPanel: React.FC<MenuPanelProps> = ({ setMenuOpen, setIsResumeOpen }) => {
  const { t, language, setLanguage } = useLanguage();
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const close = () => setMenuOpen(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [setMenuOpen]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={close}
        className="fixed inset-0 z-40 bg-ink/20"
      />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed inset-x-4 top-[84px] z-50 mx-auto max-h-[calc(100dvh-100px)] max-w-[560px] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-card p-3 shadow-2xl"
        role="dialog"
        aria-label={t.menu}
      >
        <p className={sectionLabel}>{t.menu}</p>
        <ul className="grid grid-cols-2 gap-0.5">
          {getNavLinks(t).map((link) => {
            const isActive = link.kind === 'page' && pathname.startsWith(link.target);
            const className = `flex min-h-11 items-center rounded-xl px-3 text-[15px] font-semibold break-words ${
              isActive ? 'bg-paper-2 text-[var(--green)]' : 'text-ink hover:bg-paper-2'
            }`;
            return (
              <li key={link.target}>
                {link.kind === 'section' ? (
                  <a href={sectionHref(link.target, onHome)} onClick={close} className={className}>
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.target} onClick={close} className={className}>
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-2 border-t border-dashed border-line pt-2.5">
          <p className={sectionLabel}>{t.resume}</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                close();
                setIsResumeOpen(true);
              }}
              className="btn-primary !h-11 justify-center"
            >
              <Eye size={15} aria-hidden="true" />
              {t.viewResume}
            </button>
            <a
              href={resume.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="btn-outline !h-11 justify-center"
            >
              <Download size={15} aria-hidden="true" />
              {t.downloadResume}
            </a>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-line pt-2.5">
          <div
            className="flex rounded-full border border-line bg-paper-2 p-0.5"
            role="group"
            aria-label={t.language}
          >
            {languages.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                aria-pressed={code === language}
                className={`min-h-10 min-w-11 rounded-full px-3 text-[11px] font-extrabold ${
                  code === language ? 'bg-[var(--green)] text-white' : 'text-ink-soft'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <a
              href={LINKEDIN_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-button size-10"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a
              href={GITHUB_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-button size-10"
              aria-label="GitHub"
            >
              <Github size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default MenuPanel;
