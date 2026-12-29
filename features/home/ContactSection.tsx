import React from 'react';
import { Mail, Copy, Check, Phone, Linkedin, Download, Clock } from 'lucide-react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PhysicalCard } from '../../components/ui/PhysicalCard';
import { Reveal } from '../../components/ui/Reveal';
import { EmailLink } from '../../components/ui/EmailLink';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { resume } from '../../lib/resume';
import { getHireCopy, CONTACT_EMAIL, WHATSAPP_LINK, LINKEDIN_LINK } from './hireCopy';

interface ContactSectionProps {
  handleCopyEmail: () => void;
  copiedEmail: boolean;
}

// One taped note with every way to reach me, so nobody has to hunt for it.
export const ContactSection: React.FC<ContactSectionProps> = ({ handleCopyEmail, copiedEmail }) => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const c = getHireCopy(language);

  const linkClass =
    'flex items-center gap-3 p-3 bg-paper-2 border border-line rounded-sm text-ink hover:text-clay hover:border-clay transition-all';

  return (
    <section id="contact" className="pt-24 pb-12 sm:pt-32 sm:pb-16 bg-paper relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-3xl">
        <SectionHeading pretitle={c.contactPretitle} title={c.contactTitle} />

        <Reveal delay={0.1}>
          <div className="relative">
            <div className={`tape ${theme === 'dark' ? 'tape-dark' : ''} top-[-20px] left-1/2 -translate-x-1/2`}></div>
            <PhysicalCard className="p-6 sm:p-10" style={{ rotate: '-0.8deg' }} tiltRange={0}>
              <h3 className="font-sans font-extrabold text-ink text-xl sm:text-2xl tracking-tight mb-2">{c.contactHeading}</h3>
              <p className="text-ink-soft text-sm font-light mb-6">{c.contactSub}</p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-[11px] font-semibold text-ink-soft">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-olive animate-pulse"></span>
                  {c.availability}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} className="text-clay" />
                  {c.timezone}
                </span>
              </div>

              {/* Primary: email */}
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <EmailLink
                  email={CONTACT_EMAIL}
                  className="flex-1 flex items-center gap-3 px-4 py-3 bg-clay hover:brightness-110 text-white rounded-sm shadow-md transition-all"
                >
                  <Mail size={16} />
                  <span className="text-sm font-semibold break-all">{CONTACT_EMAIL}</span>
                </EmailLink>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-card border border-line text-ink-soft hover:text-clay hover:border-clay rounded-sm text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? c.copied : c.copyEmail}</span>
                </button>
              </div>

              {/* Secondary channels */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Phone size={15} className="shrink-0" />
                  <span className="text-xs font-semibold">{c.whatsappLabel}</span>
                </a>
                <a href={LINKEDIN_LINK} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Linkedin size={15} className="shrink-0" />
                  <span className="text-xs font-semibold">{c.linkedinLabel}</span>
                </a>
                <a href={resume.downloadUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Download size={15} className="shrink-0" />
                  <span className="text-xs font-semibold">{c.resumeLabel}</span>
                </a>
              </div>
            </PhysicalCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
