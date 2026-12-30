import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

import { languages, useLanguage } from '../../context/LanguageContext';

const languageNames = { en: 'English', de: 'Deutsch', ar: 'العربية' };

// "EN ▼" in the navigation bar. Opens a short list of the three languages.
export const LanguageSwitch: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="icon-button h-9 gap-1 px-3 text-[12.5px] font-bold"
        aria-label={t.language}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {language.toUpperCase()}
        <ChevronDown size={12} className="opacity-60" aria-hidden="true" />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.language}
          className="absolute end-0 top-11 z-10 w-36 rounded-2xl border border-line bg-card p-1.5 shadow-lg"
        >
          {languages.map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={code === language}
                onClick={() => {
                  setLanguage(code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-start text-[13px] font-semibold ${
                  code === language ? 'bg-paper-2 text-[var(--green)]' : 'text-ink hover:bg-paper-2'
                }`}
              >
                {languageNames[code]}
                <span className="text-[10px] font-bold opacity-60">{code.toUpperCase()}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitch;
