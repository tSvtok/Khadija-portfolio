import { ContactCta } from '@/components/home/ContactCta'
import { ExperiencePreview } from '@/components/home/ExperiencePreview'
import { ProjectsScrollShowcase } from '@/components/home/ProjectsScrollShowcase'
import { Hero } from '@/components/home/Hero'
import { HeroIntro } from '@/components/home/HeroIntro'
import { SkillsPreview } from '@/components/home/SkillsPreview'

export default function HomePage() {
  return (
    <>
      <HeroIntro />
      <Hero />
      <SkillsPreview />
      <ProjectsScrollShowcase />
      <ExperiencePreview />
      <ContactCta />
    </>
  )
}
