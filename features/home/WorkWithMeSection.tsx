import React from 'react';
import { Check, Mail, FileText, Briefcase, Layers } from 'lucide-react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PhysicalCard } from '../../components/ui/PhysicalCard';
import { Reveal } from '../../components/ui/Reveal';
import { EmailLink } from '../../components/ui/EmailLink';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { getHireCopy, CONTACT_EMAIL } from './hireCopy';

interface WorkWithMeSectionProps {
  setIsResumeOpen: (open: boolean) => void;
  expLabel: string;
}

// Two taped cards side by side: one for agencies (white-label work),
// one for hiring teams (full-time roles). Each ends in a single clear action.
export const WorkWithMeSection: React.FC<WorkWithMeSectionProps> = ({ setIsResumeOpen, expLabel }) => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const c = getHireCopy(language);
  const tapeClass = `tape tape-sm ${theme === 'dark' ? 'tape-dark' : ''}`;

  return (
    <section id="work-with-me" className="py-24 sm:py-32 bg-paper border-b border-line relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <SectionHeading pretitle={c.workPretitle} title={c.workTitle} />

        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 items-start">
            {/* Agencies */}
            <div className="relative lg:col-span-3">
              <div className={`${tapeClass} top-[-14px] left-1/2 -translate-x-1/2`}></div>
              <PhysicalCard className="p-6 sm:p-8" style={{ rotate: '-1deg' }} tiltRange={0}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded bg-clay/10 flex items-center justify-center text-clay">
                    <Layers size={16} />
                  </div>
                  <h3 className="font-sans font-extrabold text-ink text-lg">{c.agencyTitle}</h3>
                </div>
                <p className="text-ink-soft text-sm font-light leading-relaxed mb-5">{c.agencyIntro}</p>

                <ul className="space-y-2.5 mb-6">
                  {c.agencyServices.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-ink leading-snug">
                      <Check size={15} className="text-olive shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="clay-bubble p-4 mb-6">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-ink-soft/70 mb-2">{c.agencyHowTitle}</p>
                  <ul className="space-y-1.5">
                    {c.agencyHow.map((item) => (
                      <li key={item} className="text-xs sm:text-[13px] text-ink-soft leading-snug">— {item}</li>
                    ))}
                  </ul>
                </div>

                <EmailLink
                  email={CONTACT_EMAIL}
                  subject={c.agencySubject}
                  body={'Hi Mafrook,\n\nProject:\nWhat you need from me:\nTimeline:\nBudget (rough is fine):\n'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-clay hover:brightness-110 text-white font-semibold text-xs tracking-widest uppercase rounded-sm shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <Mail size={14} />
                  <span>{c.agencyCta}</span>
                </EmailLink>
              </PhysicalCard>
            </div>

            {/* Hiring teams */}
            <div className="relative lg:col-span-2">
              <div className={`${tapeClass} top-[-14px] left-1/2 -translate-x-1/2`}></div>
              <PhysicalCard className="p-6 sm:p-8" style={{ rotate: '1.2deg' }} tiltRange={0}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded bg-denim/10 flex items-center justify-center text-denim">
                    <Briefcase size={16} />
                  </div>
                  <h3 className="font-sans font-extrabold text-ink text-lg">{c.hiringTitle}</h3>
                </div>
                <p className="text-ink-soft text-sm font-light leading-relaxed mb-4">{c.hiringIntro}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {c.hiringRoles.map((role) => (
                    <span
                      key={role}
                      className="bg-paper-2 border border-line text-ink px-3 py-1 rounded-full text-[11px] font-semibold"
                    >
                      {role}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2.5 mb-6">
                  {c.hiringPoints(expLabel).map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-ink leading-snug">
                      <Check size={15} className="text-denim shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-line text-ink hover:text-clay hover:border-clay font-semibold text-xs tracking-widest uppercase rounded-sm shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <FileText size={14} />
                  <span>{c.hiringCta}</span>
                </button>
              </PhysicalCard>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WorkWithMeSection;
