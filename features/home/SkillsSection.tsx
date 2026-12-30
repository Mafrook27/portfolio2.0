import React from 'react';

import { useLanguage } from '../../context/LanguageContext';
import { skillGroups, skills } from '../../lib/data';
import { getHomeCopy } from './homeCopy';

// Where the tape sits on each card, so the four cards don't look stamped out.
const tapeStyles: React.CSSProperties[] = [
  { left: 18, transform: 'rotate(-4deg)' },
  { right: 18, transform: 'rotate(3deg)' },
  { left: 18, transform: 'rotate(-4deg)' },
  { right: 18, transform: 'rotate(3deg)' },
];

export const SkillsSection: React.FC = () => {
  const { language } = useLanguage();
  const copy = getHomeCopy(language);

  return (
    <section id="skills" className="relative scroll-mt-24 px-[18px] py-7 sm:px-8 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-[22px] text-center lg:mb-7">
          <p className="section-kicker">{copy.skillsKicker}</p>
          <h2 className="section-title">{copy.skillsTitle}</h2>
        </div>

        <div className="grid gap-[22px] md:grid-cols-2 lg:gap-x-6 lg:gap-y-[26px]">
          {skillGroups.map((group, index) => {
            const { label, line } = copy.skillLines[group];
            return (
              <article
                key={group}
                className="soft-card px-4 pt-[22px] pb-[18px] lg:px-[26px] lg:pt-7 lg:pb-6"
              >
                <span className="tape-strip -top-2.5" style={tapeStyles[index]} aria-hidden="true" />
                <h3 className="mb-1.5 text-[11px] font-extrabold tracking-[0.1em] text-[var(--green)] uppercase lg:text-xs">
                  {label}
                </h3>
                <p className="mb-3.5 text-[17px] leading-[1.3] font-extrabold tracking-[-0.01em] text-ink lg:text-[21px]">
                  {line}
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {skills[group].map((skill) => (
                    <li key={skill.label} className="soft-chip">
                      <skill.icon size={13} style={{ color: skill.color }} aria-hidden="true" />
                      {skill.label}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
