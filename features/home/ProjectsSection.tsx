import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../lib/data';
import { getHomeCopy } from './homeCopy';
import { EditorPreview, VaultPreview } from './drawings/ProjectPreviews';

const previews = { editor: EditorPreview, vault: VaultPreview };
const tilts = [-1.4, 1.2];

export const ProjectsSection: React.FC = () => {
  const { language } = useLanguage();
  const copy = getHomeCopy(language);

  return (
    <section id="projects" className="relative scroll-mt-24 px-[18px] py-7 sm:px-8 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-[26px] text-center lg:mb-9">
          <p className="section-kicker">{copy.projectsKicker}</p>
          <h2 className="section-title">{copy.projectsTitle}</h2>
        </div>

        <div className="grid gap-9 md:grid-cols-2 lg:gap-12">
          {projects.map((project, index) => {
            const Preview = previews[project.preview];
            const text = copy.projects[index];
            return (
              <article
                key={project.title}
                className="project-card relative bg-[#fbfaf6] px-3 pt-3 pb-5 lg:px-4 lg:pt-4 lg:pb-6"
                style={{ transform: `rotate(${tilts[index % tilts.length]}deg)` }}
              >
                <span
                  className="tape-strip -top-3 left-1/2 -ml-[34px] h-[22px] w-[68px] -rotate-3"
                  aria-hidden="true"
                />
                <div className="aspect-[16/10] overflow-hidden rounded-sm bg-[#f3eee9]">
                  <Preview />
                </div>

                <h3 className="mt-4 text-lg font-extrabold tracking-[-0.01em] text-ink lg:text-[22px]">
                  {text.title}
                </h3>
                {text.lines.map((line) => (
                  <p key={line} className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4a4f68] lg:text-[15px]">
                    {line}
                  </p>
                ))}

                <ul className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="soft-chip !px-2 !py-1 !text-[11px]">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline !h-10 !px-4 !text-[13px]"
                  >
                    <Github size={15} aria-hidden="true" />
                    {copy.viewCode}
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !h-10 !px-4 !text-[13px]"
                    >
                      {copy.viewLive}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
