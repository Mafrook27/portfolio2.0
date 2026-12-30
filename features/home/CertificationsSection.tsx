import React from 'react';
import { ArrowUpRight } from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import { usePlayWhenVisible } from '../../lib/usePlayWhenVisible';
import { certifications } from '../../lib/data';
import { getHomeCopy } from './homeCopy';
import { certDoodles } from './drawings/CertDoodles';
import './certificationsSection.css';

export const CertificationsSection: React.FC = () => {
  const { language } = useLanguage();
  const copy = getHomeCopy(language);
  const sectionRef = usePlayWhenVisible<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="relative scroll-mt-24 px-[18px] py-7 sm:px-8 lg:px-10 lg:py-10"
    >
      <div className="mx-auto max-w-[1080px]">
        <div className="mb-[22px] text-center lg:mb-7">
          <p className="section-kicker">{copy.certsKicker}</p>
          <h2 className="section-title">{copy.certsTitle}</h2>
        </div>

        <div className="cert-grid relative grid grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => {
            const Doodle = certDoodles[index];
            const content = (
              <>
                <span className="cert-art mb-2.5 block">
                  <Doodle />
                </span>
                <span className="block text-sm leading-[1.25] font-extrabold lg:text-[15px]">
                  {cert.title}
                </span>
                <span className="mt-0.5 block text-[11.6px] text-[#4a4f68] lg:text-[12.4px]">
                  {cert.issuer}
                </span>
                {cert.inProgress ? (
                  <span className="handwritten mt-1 text-xl leading-none text-[#4a4f68] lg:text-[21px]">
                    {copy.inProgress}
                  </span>
                ) : (
                  <span className="handwritten mt-1 inline-flex items-center gap-1 text-xl leading-none text-[var(--green)] lg:text-[21px]">
                    {cert.year}
                    <ArrowUpRight size={13} strokeWidth={2.4} aria-hidden="true" />
                  </span>
                )}
              </>
            );

            const itemClass =
              'cert-item flex flex-col items-center px-1.5 pt-4 pb-[18px] text-center text-ink';
            return cert.url ? (
              <a
                key={cert.title}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${cert.title}, ${cert.issuer}`}
                className={itemClass}
              >
                {content}
              </a>
            ) : (
              <div key={cert.title} className={itemClass}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
