import React, { useState } from 'react';

import { useLanguage } from '../../context/LanguageContext';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { getHomeCopy, type JobCopy, type TimelineStep } from './homeCopy';
import './experienceFolder.css';

const STEPS_PER_PHONE_PAGE = 2;
const jobColors = ['folder-color-yellow', 'folder-color-pink'];

// The loose sheets behind the page on desktop: where each one sits and how it leans.
const sheets: React.CSSProperties[] = [
  { left: 40, right: 70, top: 82, transform: 'rotate(-0.7deg)' },
  { left: 70, right: 30, top: 85, transform: 'rotate(0.5deg)' },
  { left: 28, right: 52, top: 88, transform: 'rotate(-0.4deg)' },
  { left: 56, right: 24, top: 91, transform: 'rotate(0.4deg)' },
];

const splitIntoPages = (steps: TimelineStep[], size: number) => {
  const pages: TimelineStep[][] = [];
  for (let i = 0; i < steps.length; i += size) pages.push(steps.slice(i, i + size));
  return pages;
};

const Timeline: React.FC<{ steps: TimelineStep[] }> = ({ steps }) => (
  <div>
    {steps.map((step) => (
      <div key={step.title} className="timeline-step">
        <div className="timeline-rail" aria-hidden="true">
          <span className="timeline-dot" />
        </div>
        <div className="pt-0.5 pb-4">
          <p className="m-0 flex flex-wrap items-baseline gap-2">
            <span className="timeline-title">{step.title}</span>
            <span className="timeline-tag">{step.tag}</span>
          </p>
          <p className="timeline-text">{step.text}</p>
        </div>
      </div>
    ))}
  </div>
);

const PageHeading: React.FC<{ job: JobCopy }> = ({ job }) => (
  <>
    <h3 className="folder-company handwritten">{job.company}</h3>
    <p className="folder-meta">{job.meta}</p>
  </>
);

// Phone: a small stack of pages. Tapping the front page sends it to the back.
const PhonePages: React.FC<{ job: JobCopy; nextPage: string; startAgain: string }> = ({
  job,
  nextPage,
  startAgain,
}) => {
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
            data-depth={depth}
            className={`folder-page paper-grain ${leaving === index ? 'is-leaving' : ''}`}
            onAnimationEnd={() => setLeaving(null)}
            onClick={depth === 0 ? showNextPage : undefined}
            aria-hidden={depth !== 0}
          >
            <PageHeading job={job} />
            <Timeline steps={steps} />
            {pages.length > 1 && (
              <button
                type="button"
                className="folder-next handwritten text-start"
                tabIndex={depth === 0 ? 0 : -1}
              >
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
const DesktopPage: React.FC<{ job: JobCopy }> = ({ job }) => {
  const half = Math.ceil(job.steps.length / 2);
  return (
    <div className="folder-pages">
      <div className="folder-page paper-grain" data-depth={0}>
        <PageHeading job={job} />
        <div className="folder-columns">
          <Timeline steps={job.steps.slice(0, half)} />
          <Timeline steps={job.steps.slice(half)} />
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
  const job = copy.jobs[activeJob];

  return (
    <section id="experience" className="relative scroll-mt-24 px-[18px] py-7 sm:px-8 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-[22px] text-center lg:mb-7">
          <p className="section-kicker">{copy.experienceKicker}</p>
          <h2 className="section-title">{copy.experienceTitle}</h2>
        </div>

        <div className="folder mx-auto max-w-[420px] lg:max-w-[1000px]">
          {/* Empty folder at the back, waiting for the next job */}
          <div className="folder-layer" style={{ top: 0 }} aria-hidden="true">
            <span className="folder-tab folder-tab-2 folder-color-grey">
              <span className="folder-tab-name handwritten text-[#4a4f68]">{copy.nextOne}</span>
            </span>
            <div className="folder-body folder-color-grey" />
          </div>

          {copy.jobs.map((item, index) => (
            <div
              key={item.tab}
              className="folder-layer"
              style={{ top: index === activeJob ? 40 : 20, zIndex: index === activeJob ? 2 : 1 }}
            >
              <button
                type="button"
                className={`folder-tab folder-tab-${index} ${jobColors[index]}`}
                onClick={() => setActiveJob(index)}
                aria-pressed={index === activeJob}
              >
                <span className="folder-tab-name handwritten">{item.tab}</span>
                <span className="folder-tab-years">{item.years}</span>
              </button>
              <div className={`folder-body ${jobColors[index]}`} />
            </div>
          ))}

          {sheets.map((style, index) => (
            <div key={index} className="folder-sheet paper-grain" style={style} aria-hidden="true" />
          ))}

          {isDesktop ? (
            <DesktopPage job={job} />
          ) : (
            <PhonePages key={activeJob} job={job} nextPage={copy.nextPage} startAgain={copy.startAgain} />
          )}

          <div className="folder-pocket" aria-hidden="true">
            <div className={`folder-pocket-face ${jobColors[activeJob]}`} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
