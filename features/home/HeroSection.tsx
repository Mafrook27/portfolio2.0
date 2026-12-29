import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import { useUi } from '../../context/UiContext';
import { usePlayWhenVisible } from '../../lib/usePlayWhenVisible';
import { getHomeCopy } from './homeCopy';
import { HeroRoles } from './drawings/HeroRoles';
import { HeadlinePen } from './drawings/HeadlinePen';
import './heroSection.css';

export const HeroSection: React.FC = () => {
  const { language } = useLanguage();
  const { setResumeOpen } = useUi();
  const copy = getHomeCopy(language);
  const sectionRef = usePlayWhenVisible<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative px-5 pt-[96px] pb-4 sm:px-8 lg:px-10 lg:pt-[140px] lg:pb-5"
    >
      <div className="hero-grid mx-auto max-w-[1240px]">
        <div className="hero-text">
          <div className="hero-intro">
            <p className="handwritten m-0 origin-left -rotate-2 text-[34px] leading-[0.95] text-[var(--green)] lg:text-[44px] lg:leading-none">
              {copy.hello}
            </p>
            <div className="hero-roles" dir="ltr">
              <HeroRoles />
            </div>
          </div>

          <h1 className="hero-headline text-ink">
            {copy.headlineTop}
            <br />
            <span className="relative text-[var(--green)]">
              {copy.headlineBottom}
              <HeadlinePen />
            </span>
          </h1>

          <div className="hero-actions flex flex-wrap items-center gap-2.5 lg:gap-3">
            <a href="#contact" className="btn-primary">
              {copy.workWithMe}
              <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
            </a>
            <button type="button" onClick={() => setResumeOpen(true)} className="btn-outline">
              <FileText size={15} aria-hidden="true" className="lg:hidden" />
              {copy.resume}
            </button>
          </div>
        </div>

        <figure className="hero-photo m-0">
          <span className="tape-strip" aria-hidden="true" />
          <img src="/1774159206336.jpg" alt="Mafrook" width={400} height={400} fetchPriority="high" />
          <figcaption className="handwritten">{copy.photoCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default HeroSection;
