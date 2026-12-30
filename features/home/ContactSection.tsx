import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

import { useLanguage } from '../../context/LanguageContext';
import { usePlayWhenVisible } from '../../lib/usePlayWhenVisible';
import { EmailLink } from '../../components/ui/EmailLink';
import { CONTACT_EMAIL, GITHUB_LINK, LINKEDIN_LINK, WHATSAPP_LINK } from '../../lib/contact';
import { getHomeCopy } from './homeCopy';
import { Envelope } from './drawings/Envelope';
import './contactSection.css';

const otherWays = [
  { label: 'WhatsApp', href: WHATSAPP_LINK, Icon: FaWhatsapp },
  { label: 'LinkedIn', href: LINKEDIN_LINK, Icon: Linkedin },
  { label: 'GitHub', href: GITHUB_LINK, Icon: Github },
];

export const ContactSection: React.FC = () => {
  const { language } = useLanguage();
  const copy = getHomeCopy(language);
  const sectionRef = usePlayWhenVisible<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-24 px-[18px] py-7 sm:px-8 lg:px-10 lg:py-10"
    >
      <div className="mb-[22px] text-center lg:mb-7">
        <p className="section-kicker">{copy.contactKicker}</p>
        <h2 className="section-title">{copy.contactTitle}</h2>
      </div>

      <div className="mx-auto grid max-w-[1080px] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_480px]">
        {/* The note beside the envelope, desktop only */}
        <div className="hidden lg:block">
          <p className="m-0 text-[44px] leading-[1.1] font-extrabold tracking-[-0.03em] whitespace-pre-line text-ink">
            {copy.contactHeading}
          </p>
          <p className="mt-[18px] text-[17px] leading-[1.6] text-[#4a4f68]">{copy.contactSub}</p>
          <div className="mt-[26px] grid gap-3 text-base leading-normal">
            <p className="m-0">
              <span className="handwritten text-2xl text-[var(--green)]">{copy.buildingLabel}</span>
              <br />
              {copy.buildingText}
            </p>
            <p className="m-0">
              <span className="handwritten text-2xl text-[var(--green)]">{copy.hiringLabel}</span>
              <br />
              {copy.hiringText}
            </p>
          </div>
        </div>

        <div className="contact-envelope">
          <div className="contact-envelope-scale">
            <Envelope addressee={copy.envelopeTo}>
              <p className="handwritten m-0 text-[28px] leading-none text-[var(--green)]">
                {copy.letterHello}
              </p>
              <p className="mt-2 mb-1 text-[15px] leading-[1.35] font-bold text-ink">{copy.letterTitle}</p>
              <p className="mb-5 text-xs text-[#4a4f68]">{copy.letterSub}</p>

              <div className="flex justify-between px-1">
                <EmailLink email={CONTACT_EMAIL} className="contact-way">
                  <span className="contact-way-icon is-main">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  Email
                </EmailLink>
                {otherWays.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-way"
                  >
                    <span className="contact-way-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    {label}
                  </a>
                ))}
              </div>
            </Envelope>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
