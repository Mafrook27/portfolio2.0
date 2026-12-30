import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

import { useLanguage } from '../../context/LanguageContext';
import { usePlayWhenVisible } from '../../lib/usePlayWhenVisible';
import { getHomeCopy } from '../../features/home/homeCopy';
import { EmailLink } from '../ui/EmailLink';
import { CONTACT_EMAIL, GITHUB_LINK, LINKEDIN_LINK, WHATSAPP_LINK } from '../../lib/contact';

const socials = [
  { label: 'WhatsApp', href: WHATSAPP_LINK, Icon: FaWhatsapp },
  { label: 'LinkedIn', href: LINKEDIN_LINK, Icon: Linkedin },
  { label: 'GitHub', href: GITHUB_LINK, Icon: Github },
];

// A cup of coffee whose steam draws itself once.
const CoffeeCup: React.FC = () => (
  <svg
    aria-hidden="true"
    width="34"
    height="36"
    viewBox="0 0 46 48"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path
      className="coffee-steam"
      d="M15 14 C 12 10, 18 8, 15 3"
      stroke="#11875A"
      strokeWidth="2"
      opacity="0.5"
    />
    <path
      className="coffee-steam coffee-steam-late"
      d="M23 14 C 20 10, 26 8, 23 3"
      stroke="#11875A"
      strokeWidth="2"
      opacity="0.5"
    />
    <path
      d="M7 19 H 31 V 36 C 31 41, 27 44, 22 44 H 16 C 11 44, 7 41, 7 36 Z"
      stroke="#1E2340"
      strokeWidth="2.2"
      fill="#FFFCF4"
    />
    <path d="M31 23 C 38 23, 39 33, 31 33" stroke="#1E2340" strokeWidth="2.2" />
    <path d="M9 26 H 29" stroke="#11875A" strokeWidth="1.6" opacity="0.6" />
  </svg>
);

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const copy = getHomeCopy(language);
  const footerRef = usePlayWhenVisible<HTMLElement>();

  return (
    <footer ref={footerRef} className="flex flex-col items-center gap-3 px-5 pt-6 pb-10 lg:pt-11 lg:pb-16">
      <div className="flex items-end gap-2.5">
        <CoffeeCup />
        <div className="text-start">
          <p className="handwritten m-0 text-[19px] leading-[1.1] font-semibold text-[var(--green)]">
            {copy.thanks}
          </p>
          <p className="handwritten m-0 text-[17px] leading-[1.1] font-semibold text-ink">{copy.coffee}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <EmailLink email={CONTACT_EMAIL} className="footer-icon" aria-label="Email">
          <Mail size={17} aria-hidden="true" />
        </EmailLink>
        {socials.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="footer-icon"
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        ))}
      </div>

      <p className="m-0 text-[10px] tracking-[0.12em] text-[#4a4f68] uppercase">© 2026 Mafrook Kuthpudeen</p>
    </footer>
  );
};

export default Footer;
