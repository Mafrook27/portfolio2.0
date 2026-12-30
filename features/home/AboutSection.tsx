import React from 'react';

import { useLanguage } from '../../context/LanguageContext';
import { usePlayWhenVisible } from '../../lib/usePlayWhenVisible';
import { getHomeCopy } from './homeCopy';
import { AboutDrawing } from './drawings/AboutDrawing';

export const AboutSection: React.FC = () => {
  const { language } = useLanguage();
  const copy = getHomeCopy(language);
  const sectionRef = usePlayWhenVisible<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-24 px-5 py-7 sm:px-8 lg:px-10 lg:py-10"
    >
      <div className="mx-auto grid max-w-[976px] gap-[22px] lg:grid-cols-[360px_minmax(0,560px)] lg:items-start lg:justify-center lg:gap-14">
        <div className="order-2 flex justify-center lg:order-1 lg:pt-9">
          <div className="w-[250px] lg:w-[314px]">
            <AboutDrawing />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="section-kicker text-center lg:text-start">{copy.aboutKicker}</p>
          <h2 className="section-title text-center leading-[1.15] lg:mb-3.5 lg:text-start lg:text-[36px]">
            {copy.aboutTitle}
          </h2>
          <p className="mt-[22px] text-[15px] leading-[1.6] text-[#4a4f68] lg:mt-0 lg:text-[17px] lg:leading-[1.7] lg:text-ink-soft">
            {copy.aboutText}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
