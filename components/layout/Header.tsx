import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import { useFadeWhileScrolling } from '../../lib/useFadeWhileScrolling';
import { LanguageSwitch } from '../ui/LanguageSwitch';
import { getNavLinks, sectionHref } from './navLinks';

interface HeaderProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  setIsResumeOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
}

const Logo: React.FC<{ onHome: boolean }> = ({ onHome }) => (
  <Link
    to="/"
    className="text-[17px] font-extrabold text-ink"
    dir="ltr"
    onClick={() => onHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
  >
    mafrook<span className="text-[var(--green)]">.</span>
  </Link>
);

export const Header: React.FC<HeaderProps> = ({
  menuOpen,
  setMenuOpen,
  setIsResumeOpen,
  setIsSearchOpen,
}) => {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const navRef = useFadeWhileScrolling<HTMLElement>();

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-[18px] pt-3.5 lg:pt-7">
      <nav ref={navRef} aria-label="Main" className={`site-nav ${menuOpen ? 'is-menu-open' : ''}`}>
        <Logo onHome={onHome} />

        {/* Desktop: every link, then search, language and resume */}
        <div className="hidden items-center gap-[22px] lg:flex">
          <ul className="flex gap-5">
            {getNavLinks(t).map((link) => (
              <li key={link.target}>
                {link.kind === 'section' ? (
                  <a href={sectionHref(link.target, onHome)} className="nav-link">
                    {link.label}
                  </a>
                ) : (
                  <Link
                    to={link.target}
                    className={`nav-link ${pathname.startsWith(link.target) ? 'text-[var(--green)]' : ''}`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <span className="h-[22px] w-px bg-[rgba(60,40,30,0.14)]" aria-hidden="true" />
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="icon-button size-9"
              aria-label={t.search}
              title={`${t.search} (Ctrl+K)`}
            >
              <Search size={15} aria-hidden="true" />
            </button>
            <LanguageSwitch />
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="h-9 rounded-full bg-[var(--green)] px-4 text-[13px] font-bold text-white"
            >
              {t.resume}
            </button>
          </div>
        </div>

        {/* Phone: search and menu */}
        <div className="flex gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="icon-button size-11"
            aria-label={t.search}
          >
            <Search size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="icon-button size-11"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
