import React, { useRef } from 'react';

import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { SkillsSection } from './SkillsSection';
import { ExperienceSection } from './ExperienceSection';
import { ServicesSection } from './ServicesSection';
import { ProjectsSection } from './ProjectsSection';
import { CertificationsSection } from './CertificationsSection';
import { ContactSection } from './ContactSection';
import { PageDoodles } from './PageDoodles';

export const HomePage: React.FC = () => {
  const pageRef = useRef<HTMLElement>(null);

  return (
    <main ref={pageRef} className="relative">
      <PageDoodles container={pageRef} />
      <div className="relative z-[1]">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ServicesSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </div>
    </main>
  );
};

export default HomePage;
