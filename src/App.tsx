import { LazyMotion, domAnimation } from 'motion/react'
import Elias from '@/components/ui/elias-author-hero'
import { ELIAS_HERO_CONFIG } from '@/data/portfolio'
import { AboutSection } from '@/components/portfolio/AboutSection'
import { SkillsSection } from '@/components/portfolio/SkillsSection'
import { ProjectsSection } from '@/components/portfolio/ProjectsSection'
import { EducationSection } from '@/components/portfolio/EducationSection'
import { ExperienceSection } from '@/components/portfolio/ExperienceSection'
import { ContactSection } from '@/components/portfolio/ContactSection'
import { Footer } from '@/components/portfolio/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d0f14] text-[#f4f4f7]">
      {/* Centerpiece Elias Author Hero adapted for SK Tamim */}
      <Elias {...ELIAS_HERO_CONFIG} />

      {/* Below-the-fold Engineering Portfolio Sections */}
      <LazyMotion features={domAnimation}>
        <main>
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <Footer />
      </LazyMotion>
    </div>
  )
}
