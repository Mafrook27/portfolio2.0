import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import { usePlayWhenVisible } from '../../lib/usePlayWhenVisible';
import { getHomeCopy, type ServiceCopy } from './homeCopy';
import { BuildDrawing, ConnectDrawing, FixDrawing, RunDrawing } from './drawings/ServiceDrawings';
import './servicesSection.css';

const SECONDS_BETWEEN_NOTES = 0.7;

// Look of each note: drawing, ink colour, tape colour and how much it leans.
const notes = [
  { Drawing: BuildDrawing, ink: '#DB4B7F', tape: 'rgba(150,228,200,0.85)', tilt: -1.2 },
  { Drawing: ConnectDrawing, ink: '#1E2340', tape: 'rgba(248,170,194,0.85)', tilt: 0.9 },
  { Drawing: FixDrawing, ink: '#17A07F', tape: 'rgba(150,228,200,0.85)', tilt: -0.6 },
  { Drawing: RunDrawing, ink: '#11875A', tape: 'rgba(248,170,194,0.85)', tilt: 1.1 },
];

// The speech bubble's hand-drawn outline. It stretches to fit the question.
const BubbleOutline: React.FC<{ color: string }> = ({ color }) => (
  <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" fill="none">
    <path
      d="M7 2 C 30 1.2, 70 1.6, 94 2.2 C 98.5 2.4, 99 6, 99 12 C 99.2 22, 99 28, 98 31 C 97 33.5, 94 33.6, 90 33.6 L 22 33.8 L 12 39.5 L 13 33.8 L 6 33.8 C 2 33.6, 1 31, 1 26 C .8 18, 1 10, 1.2 6 C 1.5 3, 3.5 2.1, 7 2 Z"
      stroke={color}
      strokeWidth="1.3"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      opacity=".7"
    />
  </svg>
);

interface ServiceNoteProps {
  service: ServiceCopy;
  index: number;
}

const ServiceNote: React.FC<ServiceNoteProps> = ({ service, index }) => {
  const { Drawing, ink, tape, tilt } = notes[index];
  // Changing the key mounts the note's insides again, which replays its animation.
  const [playCount, setPlayCount] = useState(0);
  const replay = () => setPlayCount((count) => count + 1);

  const timing = {
    '--start': `${index * SECONDS_BETWEEN_NOTES}s`,
    '--letters': service.code.length,
  } as React.CSSProperties;

  return (
    <div
      className="service-card paper-grain"
      style={{ transform: `rotate(${tilt}deg)` }}
      tabIndex={0}
      onMouseEnter={replay}
      onFocus={replay}
    >
      <span
        className="service-tape"
        style={{ background: tape, transform: `rotate(${-tilt * 2}deg)` }}
        aria-hidden="true"
      />
      <div key={playCount} className="contents" style={timing}>
        <div className="service-art">
          <Drawing />
        </div>
        <div className="service-ask">
          <span className="service-bubble handwritten">
            <BubbleOutline color={ink} />
            <span className="service-bubble-text">{service.ask}</span>
          </span>
        </div>
        <span className="service-code" style={{ color: ink }} dir="ltr" aria-label={service.code}>
          {[...service.code].map((letter, i) => (
            <span
              key={i}
              className="service-letter"
              style={{ '--i': i } as React.CSSProperties}
              aria-hidden="true"
            >
              {letter}
            </span>
          ))}
        </span>
        <p className="service-reply">{service.reply}</p>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC = () => {
  const { language } = useLanguage();
  const copy = getHomeCopy(language);
  const sectionRef = usePlayWhenVisible<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="work-with-me"
      className="relative scroll-mt-24 px-[18px] py-7 sm:px-8 lg:px-10 lg:py-10"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-[22px] text-center lg:mb-7">
          <p className="section-kicker">{copy.servicesKicker}</p>
          <h2 className="section-title">{copy.servicesTitle}</h2>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-[18px] pt-2.5 lg:grid-cols-4 lg:gap-[26px] lg:pt-0">
          {copy.services.map((service, index) => (
            <ServiceNote key={service.code} service={service} index={index} />
          ))}
        </div>

        <div className="mt-[22px] text-center lg:mt-[34px]">
          <a href="#contact" className="btn-primary !text-[13.5px]">
            {copy.servicesButton}
            <ArrowRight size={16} className="rtl:rotate-180" aria-hidden="true" />
          </a>
          <p className="handwritten mt-2 text-lg font-semibold text-[#4a4f68]">{copy.servicesNote}</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
