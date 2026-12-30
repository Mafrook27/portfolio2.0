import React, { useEffect, useRef, useState } from 'react';

import { useLanguage, type Language } from '../../context/LanguageContext';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { experience, inLanguage, type Experience, type ExperienceStep } from '../../lib/data';
import { getHomeCopy } from './homeCopy';
import './experienceFolder.css';

const STEPS_PER_PHONE_PAGE = 2;

// Folder colours, used in turn: the first job is yellow, the second pink, and so on.
const folderColours = ['#f6de9e', '#f8c2d0', '#c9ecd9', '#dcd6f4', '#f9d3b4'];
const NEXT_FOLDER_COLOUR = '#e7ece9';

const colourOf = (jobIndex: number) => folderColours[jobIndex % folderColours.length];

// The loose sheets behind the page on desktop: where each one sits and how it leans.
const sheets: React.CSSProperties[] = [
  { left: 40, right: 70, top: 82, transform: 'rotate(-0.7deg)' },
  { left: 70, right: 30, top: 85, transform: 'rotate(0.5deg)' },
  { left: 28, right: 52, top: 88, transform: 'rotate(-0.4deg)' },
  { left: 56, right: 24, top: 91, transform: 'rotate(0.4deg)' },
];

const splitIntoPages = (steps: ExperienceStep[], size: number) => {
  const pages: ExperienceStep[][] = [];
  for (let i = 0; i < steps.length; i += size) pages.push(steps.slice(i, i + size));
  return pages;
};

const Timeline: React.FC<{ steps: ExperienceStep[]; language: Language }> = ({ steps, language }) => (
  <div>
    {steps.map((step) => (
      <div key={step.title.en} className="timeline-step">
        <div className="timeline-rail" aria-hidden="true">
          <span className="timeline-dot" />
        </div>
        <div className="pt-0.5 pb-4">
          <p className="m-0 flex flex-wrap items-baseline gap-2">
            <span className="timeline-title">{inLanguage(step.title, language)}</span>
            <span className="timeline-tag">{inLanguage(step.tag, language)}</span>
          </p>
          <p className="timeline-text">{inLanguage(step.text, language)}</p>
        </div>
      </div>
    ))}
  </div>
);

const PageHeading: React.FC<{ job: Experience; language: Language }> = ({ job, language }) => (
  <>
    <h3 className="folder-company handwritten">{job.company}</h3>
    <p className="folder-meta">{inLanguage(job.meta, language)}</p>
  </>
);

interface PhonePagesProps {
  job: Experience;
  language: Language;
  nextPage: string;
  startAgain: string;
}

// Phone: a small stack of pages. Tapping the front page sends it to the back.
const PhonePages: React.FC<PhonePagesProps> = ({ job, language, nextPage, startAgain }) => {
  const pages = splitIntoPages(job.steps, STEPS_PER_PHONE_PAGE);
  const [front, setFront] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);

  const showNextPage = () => {
    if (pages.length < 2) return;
    setLeaving(front);
    setFront((front + 1) % pages.length);
  };

  return (
    <div className="folder-pages">
      {pages.map((steps, index) => {
        const depth = (index - front + pages.length) % pages.length;
        const isLast = index === pages.length - 1;
        return (
          <div
            key={index}
            data-depth={Math.min(depth, 3)}
            className={`folder-page paper-grain ${leaving === index ? 'is-leaving' : ''}`}
            onAnimationEnd={() => setLeaving(null)}
            onClick={depth === 0 ? showNextPage : undefined}
            aria-hidden={depth !== 0}
          >
            <PageHeading job={job} language={language} />
            <Timeline steps={steps} language={language} />
            {pages.length > 1 && (
              <button type="button" className="folder-next handwritten text-start" tabIndex={depth === 0 ? 0 : -1}>
                {isLast ? startAgain : nextPage}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

// Desktop: every step on one page, in two columns.
const DesktopPage: React.FC<{ job: Experience; language: Language }> = ({ job, language }) => {
  const half = Math.ceil(job.steps.length / 2);
  return (
    <div className="folder-pages">
      <div className="folder-page paper-grain" data-depth={0}>
        <PageHeading job={job} language={language} />
        <div className="folder-columns">
          <Timeline steps={job.steps.slice(0, half)} language={language} />
          <Timeline steps={job.steps.slice(half)} language={language} />
        </div>
      </div>
    </div>
  );
};

export const ExperienceSection: React.FC = () => {
  const { language } = useLanguage();
  const copy = getHomeCopy(language);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [activeJob, setActiveJob] = useState(0);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const job = experience[activeJob];

  // With more tabs than fit, the tab row scrolls sideways; keep the open tab in view.
  // Only the row scrolls, never the page.
  useEffect(() => {
    const tab = activeTabRef.current;
    const row = tab?.parentElement;
    if (!tab || !row) return;
    const tabBox = tab.getBoundingClientRect();
    const rowBox = row.getBoundingClientRect();
    if (tabBox.left < rowBox.left) row.scrollBy({ left: tabBox.left - rowBox.left - 8 });
    else if (tabBox.right > rowBox.right) row.scrollBy({ left: tabBox.right - rowBox.right + 8 });
  }, [activeJob]);

  return (
    <section id="experience" className="relative scroll-mt-24 px-[18px] py-7 sm:px-8 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-[22px] text-center lg:mb-7">
          <p className="section-kicker">{copy.experienceKicker}</p>
          <h2 className="section-title">{copy.experienceTitle}</h2>
          {experience.length > 1 && <p className="folder-hint handwritten">{copy.tabHint}</p>}
        </div>

        <div className="folder mx-auto max-w-[420px] lg:max-w-[1000px]">
          {/* Folder bodies, back to front: the empty one for the next job, the closed jobs, the open job */}
          <div className="folder-body" style={{ top: 40, backgroundColor: NEXT_FOLDER_COLOUR }} aria-hidden="true" />
          {experience.map((item, index) =>
            index === activeJob ? null : (
              <div
                key={item.tab}
                className="folder-body"
                style={{ top: 60, backgroundColor: colourOf(index) }}
                aria-hidden="true"
              />
            ),
          )}
          <div className="folder-body" style={{ top: 80, backgroundColor: colourOf(activeJob) }} aria-hidden="true" />

          {/* One tab per job, then the empty "next one" tab */}
          <div className="folder-tabs" role="group" aria-label={copy.experienceTitle}>
            {experience.map((item, index) => {
              const isOpen = index === activeJob;
              return (
                <button
                  key={item.tab}
                  ref={isOpen ? activeTabRef : undefined}
                  type="button"
                  className={`folder-tab ${isOpen ? 'is-open' : ''}`}
                  style={{ backgroundColor: colourOf(index) }}
                  onClick={() => setActiveJob(index)}
                  aria-pressed={isOpen}
                  title={item.company}
                >
                  <span className="folder-tab-name handwritten">{item.tab}</span>
                  <span className="folder-tab-years">{inLanguage(item.years, language)}</span>
                </button>
              );
            })}
            <span className="folder-tab is-next" style={{ backgroundColor: NEXT_FOLDER_COLOUR }} aria-hidden="true">
              <span className="folder-tab-name handwritten">{copy.nextOne}</span>
            </span>
          </div>

          {sheets.map((style, index) => (
            <div key={index} className="folder-sheet paper-grain" style={style} aria-hidden="true" />
          ))}

          {isDesktop ? (
            <DesktopPage job={job} language={language} />
          ) : (
            <PhonePages
              key={activeJob}
              job={job}
              language={language}
              nextPage={copy.nextPage}
              startAgain={copy.startAgain}
            />
          )}

          <div className="folder-pocket" aria-hidden="true">
            <div className="folder-pocket-face" style={{ backgroundColor: colourOf(activeJob) }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
