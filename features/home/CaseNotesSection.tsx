import React from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PhysicalCard } from '../../components/ui/PhysicalCard';
import { PushPin } from '../../components/ui/PushPin';
import { Reveal } from '../../components/ui/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import { getHireCopy } from './hireCopy';

// Short problem → fix → result write-ups of real production work.
// Gives agencies and recruiters proof without naming the employer's clients.
const pins = ['pin-clay', 'pin-olive', 'pin-denim'];
const rotations = ['-1.6deg', '1.2deg', '-0.8deg'];

export const CaseNotesSection: React.FC = () => {
  const { language } = useLanguage();
  const c = getHireCopy(language);

  return (
    <section id="case-notes" className="py-24 sm:py-32 bg-paper border-b border-line relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        <SectionHeading pretitle={c.casePretitle} title={c.caseTitle} />

        <Reveal delay={0.1}>
          <p className="text-ink-soft text-sm sm:text-base font-light leading-relaxed text-center max-w-2xl mx-auto -mt-6 mb-14">
            {c.caseIntro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 pt-4">
            {c.cases.map((note, idx) => (
              <PhysicalCard
                key={note.title}
                className="p-5 sm:p-6 flex flex-col h-full"
                style={{ rotate: rotations[idx % rotations.length] }}
                tiltRange={4}
              >
                <PushPin colorClass={pins[idx % pins.length]} />

                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-ink-soft/60 mb-2">
                  #{String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans font-extrabold text-ink text-base leading-snug mb-4">{note.title}</h3>

                <dl className="space-y-3 text-xs sm:text-[13px] leading-relaxed flex-1">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-clay mb-0.5">{c.caseLabels.problem}</dt>
                    <dd className="text-ink-soft font-light">{note.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-denim mb-0.5">{c.caseLabels.fix}</dt>
                    <dd className="text-ink-soft font-light">{note.fix}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-olive mb-0.5">{c.caseLabels.result}</dt>
                    <dd className="text-ink font-medium">{note.result}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-dashed border-line">
                  {note.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-paper-2 border border-line text-ink-soft px-2 py-0.5 rounded-full text-[10px] font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </PhysicalCard>
            ))}
          </div>

          <p className="font-handwriting text-clay text-lg text-center mt-12 rotate-[-1deg]">{c.caseNote}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default CaseNotesSection;
